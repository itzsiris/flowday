export const authValidation = {
  name: {
    required: 'Name field is required',
    minLength: {
      value: 2,
      message: 'Name must be at least 2 characters long'
    }
  },

  email: {
    required: 'Email field is required',
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: 'Incorrect email format'
    }
  },
  password: {
    required: 'Password field is required',
    minLength: {
      value: 6,
      message: 'Password must be at least 6 characters long'
    }
  }
}
