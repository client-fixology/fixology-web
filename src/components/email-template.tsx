import * as React from 'react';

interface EmailTemplateProps {
    name: string;
    email: string;
    message: string;
}

export const EmailTemplate: React.FC<Readonly<EmailTemplateProps>> = ({
    name,email,message
}) => (
    <div>
        <h1>You'e Got A New Contact!</h1>
        <p className="text-lg font-semibold">Name: <span className="font-medium">{name}</span></p>
        <p className="text-lg font-semibold">Email: <span className="font-medium">{email}</span></p>
        <p className="text-lg font-semibold">Message: <span className="font-medium">{message}</span></p>
    </div>
);