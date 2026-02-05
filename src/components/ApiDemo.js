import React, { useState } from 'react';
import makeRequest from '../api/apiClient';
import './ApiDemo.css';

function ApiDemo() {
  const [url, setUrl] = useState('https://jsonplaceholder.typicode.com/posts/1');
  const [method, setMethod] = useState('get');
  const [postData, setPostData] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);

  const handleMakeRequest = async () => {
    setLoading(true);
    setResponse(null);

    try {
      const data = postData ? JSON.parse(postData) : null;
      const result = await makeRequest(url, method, data);
      setResponse(result);
    } catch (error) {
      setResponse({
        success: false,
        status: null,
        message: 'Failed to parse request. Please check your input.',
        data: null
      });
    } finally {
      setLoading(false);
    }
  };

  const handleTestTimeout = () => {
    setUrl('https://httpstat.us/200?sleep=10000');
    setMethod('get');
    setPostData('');
  };

  const handleTestError = () => {
    setUrl('https://jsonplaceholder.typicode.com/posts/99999999');
    setMethod('get');
    setPostData('');
  };

  const handleTestServerError = () => {
    setUrl('https://httpstat.us/500');
    setMethod('get');
    setPostData('');
  };

  const getStatusBadgeClass = (status) => {
    if (status === null) return 'bg-secondary';
    if (status >= 200 && status < 300) return 'bg-success';
    if (status >= 300 && status < 400) return 'bg-info';
    if (status >= 400 && status < 500) return 'bg-warning';
    return 'bg-danger';
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-lg-8 mx-auto">
          {/* Request Section */}
          <div className="card mb-4 shadow-sm">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">API Request</h5>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label">URL</label>
                <input
                  type="text"
                  className="form-control"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Enter API endpoint"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Method</label>
                <select
                  className="form-select"
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                >
                  <option value="get">GET</option>
                  <option value="post">POST</option>
                  <option value="put">PUT</option>
                  <option value="delete">DELETE</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Request Body (JSON)</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={postData}
                  onChange={(e) => setPostData(e.target.value)}
                  placeholder='{"key": "value"}'
                />
              </div>

              <div className="d-grid gap-2">
                <button
                  className="btn btn-primary"
                  onClick={handleMakeRequest}
                  disabled={loading}
                >
                  {loading ? 'Sending...' : 'Send Request'}
                </button>
              </div>

              <hr />

              <h6 className="mb-3">Quick Test Cases:</h6>
              <div className="btn-group-vertical w-100" role="group">
                <button
                  type="button"
                  className="btn btn-outline-secondary text-start"
                  onClick={handleTestTimeout}
                  disabled={loading}
                >
                  Test Timeout
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary text-start"
                  onClick={handleTestError}
                  disabled={loading}
                >
                  Test 404 Error
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary text-start"
                  onClick={handleTestServerError}
                  disabled={loading}
                >
                  Test 500 Error
                </button>
              </div>
            </div>
          </div>

          {response && (
            <div className="card shadow-sm">
              <div className={`card-header ${response.success ? 'bg-success' : 'bg-danger'} text-white`}>
                <h5 className="mb-0">Response</h5>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <div className="row">
                    <div className="col-md-6">
                      <p className="mb-1">
                        <strong>Status:</strong>
                      </p>
                      <span className={`badge ${getStatusBadgeClass(response.status)}`}>
                        {response.status || 'N/A'}
                      </span>
                    </div>
                    <div className="col-md-6">
                      <p className="mb-1">
                        <strong>Success:</strong>
                      </p>
                      <span className={`badge ${response.success ? 'bg-success' : 'bg-danger'}`}>
                        {response.success ? 'Yes' : 'No'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <p className="mb-1">\n                    <strong>Message:</strong>
                  </p>
                  <p className="mb-0 alert alert-info py-2 px-3">
                    {response.message}
                  </p>
                </div>

                {response.data && (
                  <div className="mb-0">
                    <p className="mb-1">
                      <strong>Data:</strong>
                    </p>
                    <div className="bg-light p-3 rounded" style={{ maxHeight: '300px', overflow: 'auto' }}>
                      <pre className="mb-0" style={{ fontSize: '12px' }}>
                        {JSON.stringify(response.data, null, 2)}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ApiDemo;
