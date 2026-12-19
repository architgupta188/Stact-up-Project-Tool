import { useAuthStore } from '../store/authStore';

/**
 * Fetch wrapper that attaches the bearer token and automatically retries once
 * via `/api/auth/refresh` if the access token is expired.
 */
export async function fetchWithAuth(url, options = {}) {
  const { token, user, setAuth, clearAuth } = useAuthStore.getState();

  const makeRequest = (authToken) => {
    const headers = new Headers(options.headers || {});
    if (authToken) {
      headers.set('Authorization', `Bearer ${authToken}`);
    }
    return fetch(url, {
      ...options,
      headers,
      credentials: 'include',
    });
  };

  let response = await makeRequest(token);

  if (response.status === 401) {
    try {
      const refreshRes = await fetch('/api/auth/refresh', {
        method: 'POST',
        credentials: 'include',
      });
      if (refreshRes.ok) {
        const refreshData = await refreshRes.json();
        setAuth(user, refreshData.accessToken);
        response = await makeRequest(refreshData.accessToken);
      } else {
        clearAuth();
      }
    } catch {
      clearAuth();
    }
  }

  return response;
}

/**
 * Reads an SSE response stream with proper line buffering across chunks
 * and invokes `onEvent(payload)` for each parsed JSON `data:` line.
 */
export async function readSSEStream(response, onEvent) {
  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error('No response body stream available');
  }

  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() ?? '';

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line.startsWith('data:')) continue;
      const jsonText = line.slice(5).trim();
      if (!jsonText) continue;

      try {
        const data = JSON.parse(jsonText);
        onEvent(data);
      } catch {
        // Ignore malformed SSE keep-alive or partial fragments
      }
    }
  }

  if (buffer.trim().startsWith('data:')) {
    const jsonText = buffer.trim().slice(5).trim();
    if (jsonText) {
      try {
        onEvent(JSON.parse(jsonText));
      } catch {
        // Ignore trailing partial fragment
      }
    }
  }
}

/**
 * Shared report generation SSE client for Startup, Investor, and Student forms.
 */
export async function submitReportGeneration({
  payload,
  navigate,
  reportStore,
  onSuccessComplete,
  onValidationError,
}) {
  const { setReportId, setStatus, setPipelineStep, reset } = reportStore;
  reset();
  setStatus('generating');

  const response = await fetchWithAuth('/api/report/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (response.status === 401) {
    setStatus('idle');
    navigate('/login');
    throw new Error('Your session has expired. Please log in again.');
  }

  if (response.status === 422) {
    const data = await response.json().catch(() => ({}));
    setStatus('idle');
    if (onValidationError && data.fields) {
      onValidationError(data.fields);
    }
    throw new Error('Please review the highlighted fields and try again.');
  }

  if (response.status === 429) {
    setStatus('idle');
    throw new Error('Rate limit reached. Please wait a moment and try again.');
  }

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    setStatus('idle');
    throw new Error(errData.message || errData.error || `Server error (${response.status})`);
  }

  let navigatedToGenerating = false;
  let completed = false;

  const streamPromise = readSSEStream(response, (data) => {
    if (data.event === 'pipeline_start' && data.reportId) {
      setReportId(data.reportId);
      if (!navigatedToGenerating) {
        navigatedToGenerating = true;
        navigate('/generating');
      }
    } else if (data.event === 'pipeline_step') {
      setPipelineStep(data.step || 1, data.label || '');
      if (!navigatedToGenerating) {
        navigatedToGenerating = true;
        navigate('/generating');
      }
    } else if (data.event === 'pipeline_complete' && !completed) {
      completed = true;
      setStatus('complete');
      setReportId(data.reportId);
      if (onSuccessComplete) onSuccessComplete(data);
      navigate(`/report/${data.reportId}`);
    } else if (data.event === 'pipeline_error') {
      setStatus('error', data.message || 'Analysis failed. Please try again.');
    }
  });

  if (!navigatedToGenerating) {
    navigatedToGenerating = true;
    navigate('/generating');
  }

  streamPromise.catch((err) => {
    console.error('Stream error:', err);
    if (!completed) {
      setStatus('error', 'Connection lost while generating your report.');
    }
  });
}
