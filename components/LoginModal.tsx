import React, { useState } from 'react';
import Modal from './Modal';
import { hashString } from '../utils/auth';

interface LoginModalProps {
  isOpen: boolean;
  mainPasswordHash: string | null;
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
  setToastMessage: (message: string) => void;
  setShowLoginModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  mainPasswordHash,
  setIsAuthenticated,
  setToastMessage,
  setShowLoginModal,
}) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!mainPasswordHash) {
      setError('لا توجد كلمة مرور رئيسية معدة.');
      return;
    }

    const inputHash = await hashString(password);
    if (inputHash === mainPasswordHash) {
      setIsAuthenticated(true);
      setShowLoginModal(false);
      setToastMessage('تم تسجيل الدخول بنجاح.');
      setError('');
    } else {
      setError('كلمة المرور غير صحيحة.');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={() => { /* Prevent closing */ }} title="تسجيل الدخول إلى التطبيق">
      <form onSubmit={handleLogin} className="space-y-4">
        <p className="text-sm text