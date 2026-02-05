export const validateForm = (formData, schema) => {
  const errors = {};

  schema.fields.forEach(field => {
    const value = formData[field.name];

    if (field.required && !value) {
      errors[field.name] = `${field.label} is required`;
      return;
    }

    if (field.minLength && value?.length < field.minLength) {
      errors[field.name] = `${field.label} must be at least ${field.minLength} characters`;
      return;
    }

    if (field.pattern && value && !field.pattern.test(value)) {
      errors[field.name] = `Invalid ${field.label}`;
    }
  });

  return errors;
};
