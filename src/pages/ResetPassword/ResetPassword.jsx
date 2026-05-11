import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthLayout from '../../layouts/AuthLayout';
import InputField from '../../components/common/InputField';
import Button from '../../components/common/Button';

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match');
    }

    setLoading(true);
    setError('');

    try {
      await axios.put(`http://localhost:5000/api/auth/resetpassword/${token}`, {
        password: formData.password
      });
      navigate('/login', { state: { message: 'Password reset successful! You can now log in.' } });
    } catch (err) {
      setError(err.response?.data?.message || 'Token is invalid or has expired.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout 
      title="Reset Password" 
      subtitle="Enter your new password below."
    >
      {error && (
        <div className="mb-4 bg-red-50 p-3 rounded-lg border border-red-200">
          <p className="text-sm text-red-600 text-center font-medium">{error}</p>
        </div>
      )}

      <form className="space-y-6" onSubmit={handleSubmit}>
        <InputField
          label="New Password"
          id="password"
          name="password"
          type="password"
          required
          placeholder="••••••••"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        />

        <InputField
          label="Confirm New Password"
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          required
          placeholder="••••••••"
          value={formData.confirmPassword}
          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
        />

        <div>
          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? 'Resetting...' : 'Reset Password'}
          </Button>
        </div>
      </form>
    </AuthLayout>
  );
};

export default ResetPassword;
