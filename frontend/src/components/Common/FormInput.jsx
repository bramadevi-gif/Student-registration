import React from 'react';
import { TextField } from '@mui/material';

const FormInput = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  error,
  helperText,
  required = false,
  disabled = false,
  fullWidth = true,
  margin = 'normal',
  autoComplete = 'off',
  multiline = false,
  rows = 1,
  placeholder = '',
  inputProps = {},
  InputLabelProps = {},
}) => {
  return (
    <TextField
      label={label}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      error={error}
      helperText={helperText}
      required={required}
      disabled={disabled}
      fullWidth={fullWidth}
      margin={margin}
      autoComplete={autoComplete}
      multiline={multiline}
      rows={rows}
      placeholder={placeholder}
      inputProps={inputProps}
      InputLabelProps={InputLabelProps}
      variant="outlined"
    />
  );
};

export default FormInput;