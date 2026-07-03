import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Form, Input, Button, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';

export default function LoginPage() {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const onFinish = async (values) => {
        setLoading(true);
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(values),
            });

            const data = await response.json();

            if (data.success) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                message.success('Login successful!');
                if (data.user.role === 'admin') {
                    navigate('/admin-dashboard');
                } else {
                    navigate('/dashboard');
                }
            } else {
                message.error(data.message || 'Invalid credentials');
            }
        } catch (error) {
            message.error('Server connection failed.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8">
                <div className="text-center mb-8">
                    <div className="w-12 h-12 bg-brand-green rounded-xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">N</div>
                    <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
                    <p className="text-gray-500">Sign in to access your dashboard</p>
                </div>

                <Form name="login" onFinish={onFinish} layout="vertical" size="large">
                    <Form.Item name="email" rules={[{ required: true, message: 'Please input your Email!' }]}>
                        <Input prefix={<UserOutlined className="text-gray-400" />} placeholder="Email Address" className="rounded-lg" />
                    </Form.Item>
                    <Form.Item name="password" rules={[{ required: true, message: 'Please input your Password!' }]}>
                        <Input.Password prefix={<LockOutlined className="text-gray-400" />} placeholder="Password" className="rounded-lg" />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={loading} className="w-full bg-brand-green hover:bg-emerald-700 h-12 rounded-lg font-semibold text-lg">
                            Sign In
                        </Button>
                    </Form.Item>
                </Form>
                <div className="text-center mt-4">
                    <span className="text-gray-500">Don't have an account? </span>
                    <Link to="/register" className="text-brand-orange font-semibold hover:underline">Sign up</Link>
                </div>
            </div>
        </div>
    );
}