'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MailCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function PendingApprovalPage() {
    const { user } = useAuth();

    return (
        <Card className="w-full max-w-md text-center">
            <CardHeader>
                <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                    <MailCheck className="h-10 w-10" />
                </div>
                <CardTitle className="mt-4">Approval Pending</CardTitle>
                <CardDescription>
                    Thank you for registering, <span className="font-semibold text-primary">{user?.email}</span>.
                    <br />
                    Your account is currently awaiting administrator approval. You will be able to log in once your account has been approved.
                </CardDescription>
            </CardHeader>
        </Card>
    );
}
