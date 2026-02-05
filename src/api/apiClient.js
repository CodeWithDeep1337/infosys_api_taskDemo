import axios from 'axios';

const apiClient = axios.create({
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const makeRequest = async (url, method = 'get', data = null) => {
  try {
    let response;

    if (method.toLowerCase() === 'post' || method.toLowerCase() === 'put') {
      response = await apiClient[method](url, data);
    } else {
      response = await apiClient[method](url);
    }

    return {
      success: true,
      status: response.status,
      data: response.data,
      message: 'Request successful'
    };
  } catch (error) {
    if (error.response) {
      return {
        success: false,
        status: error.response.status,
        data: error.response.data,
        message: getErrorMessage(error.response.status)
      };
    }

    if (error.code === 'ECONNABORTED') {
      return {
        success: false,
        status: null,
        data: null,
        message: 'Request timeout. Please try again.'
      };
    }

    return {
      success: false,
      status: null,
      data: null,
      message: 'Network error. Please check your connection.'
    };
  }
};

const getErrorMessage = (status) => {
  const messages = {
    400: 'Bad request. Please check your input.',
    401: 'Unauthorized. Please login.',
    403: 'Forbidden. Access denied.',
    404: 'Resource not found.',
    500: 'Server error. Please try later.',
    502: 'Bad gateway. Please try later.',
    503: 'Service unavailable. Please try later.',
    504: 'Gateway timeout.'
  };

  return messages[status] || `Error ${status}. Please try again.`;
};

export default makeRequest;
