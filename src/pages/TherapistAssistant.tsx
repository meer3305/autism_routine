import React, { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Stethoscope, Lightbulb, FileText, Download, AlertTriangle, CheckCircle2, Loader2, Sparkles, Send } from 'lucide-react';
import { toast } from 'sonner';
import { generateTherapeuticInsights, generateTherapeuticChatReply } from '@/utils/mistral';

export default function TherapistAssistant() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [chatLoading, setChatLoading] = useState(false);
    const [chatInput, setChatInput] = useState('');
    const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
        {
            role: 'assistant',
            content: 'Hi! I am your therapeutic recommendations assistant. Tell me about your child\'s routine challenge, and I will suggest practical next steps.',
        },
    ]);
    const [insights, setInsights] = useState<Array<{
        id: string;
        type: 'recommendation' | 'success' | 'warning';
        title: string;
        description: string;
        icon: React.ReactNode;
        color: string;
    }>>([
        {
            id: '1',
            type: 'recommendation',
            title: 'Adjust Routine Length',
            description: 'Consider optimizing routine duration based on engagement patterns.',
            icon: <Lightbulb className="text-yellow-500" />,
            color: 'bg-yellow-50 border-yellow-100'
        },
        {
            id: '2',
            type: 'success',
            title: 'Strong Visual Preference',
            description: 'Child responds well to visual-based instructions and media.',
            icon: <CheckCircle2 className="text-green-500" />,
            color: 'bg-green-50 border-green-100'
        },
        {
            id: '3',
            type: 'warning',
            title: 'Focus Area',
            description: 'Some routines may benefit from additional support or scaffolding.',
            icon: <AlertTriangle className="text-orange-500" />,
            color: 'bg-orange-50 border-orange-100'
        }
    ]);

    const generateInsights = async () => {
        setLoading(true);
        try {
            const behaviourData = 'Analyze recent routine engagement data and provide behavioral insights.';
            const mistralInsights = await generateTherapeuticInsights(behaviourData);
            
            const updatedInsights = mistralInsights.map((insight, idx) => ({
                id: String(idx + 1),
                type: insight.type,
                title: insight.title,
                description: insight.description,
                icon: insight.type === 'success' 
                    ? <CheckCircle2 className="text-green-500" />
                    : insight.type === 'warning'
                    ? <AlertTriangle className="text-orange-500" />
                    : <Lightbulb className="text-yellow-500" />,
                color: insight.type === 'success'
                    ? 'bg-green-50 border-green-100'
                    : insight.type === 'warning'
                    ? 'bg-orange-50 border-orange-100'
                    : 'bg-yellow-50 border-yellow-100'
            }));
            
            setInsights(updatedInsights);
            toast.success('Insights generated successfully!');
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Failed to generate insights';
            toast.error(message);
            console.error('Error generating insights:', error);
        } finally {
            setLoading(false);
        }
    };

    const downloadReport = () => {
        const reportData = {
            title: "Weekly Behavioral Progress Report",
            date: new Date().toLocaleDateString(),
            insights: insights.map(i => `${i.title}: ${i.description}`),
        };

        const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `progress-report-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        toast.success("Report downloaded successfully!");
    };

    const sendChatMessage = async () => {
        const message = chatInput.trim();
        if (!message || chatLoading) return;

        const history = chatMessages.slice(-8);
        setChatMessages((prev) => [...prev, { role: 'user', content: message }]);
        setChatInput('');
        setChatLoading(true);

        try {
            const reply = await generateTherapeuticChatReply(message, history);
            const content = reply.trim() || 'I could not generate a recommendation right now. Please try again.';
            setChatMessages((prev) => [...prev, { role: 'assistant', content }]);
        } catch (error) {
            const errMsg = error instanceof Error ? error.message : 'Failed to get assistant response';
            toast.error(errMsg);
            setChatMessages((prev) => [
                ...prev,
                { role: 'assistant', content: 'I\'m having trouble connecting right now. Please try again in a moment.' },
            ]);
        } finally {
            setChatLoading(false);
        }
    };

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-slate-50 font-inter pb-20">
                <Navigation />

                <main className="pt-24 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
                    <div className="flex items-center gap-4 mb-8">
                        <Button variant="ghost" size="icon" onClick={() => navigate('/caregiver')} className="rounded-full">
                            <ArrowLeft className="w-5 h-5" />
                        </Button>
                        <div>
                            <h1 className="text-3xl font-fredoka text-slate-900">Therapist Assistant</h1>
                            <p className="text-slate-500">AI-driven behavioral insights & reports</p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <Card className="rounded-[2rem] border-none shadow-md bg-white overflow-hidden">
                            <CardHeader className="bg-primary/5 border-b border-primary/10 p-8">
                                <div className="flex justify-between items-start">
                                    <div className="space-y-2">
                                        <CardTitle className="font-fredoka text-2xl flex items-center gap-2">
                                            <Stethoscope className="text-primary" />
                                            Weekly AI Analysis
                                        </CardTitle>
                                        <CardDescription>Generated based on last 7 days of activity</CardDescription>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button onClick={generateInsights} disabled={loading} variant="outline" className="rounded-xl border-primary/20 text-primary gap-2">
                                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                                            {loading ? 'Generating...' : 'Refresh'}
                                        </Button>
                                        <Button onClick={downloadReport} variant="outline" className="rounded-xl border-primary/20 text-primary gap-2">
                                            <Download className="w-4 h-4" />
                                            Export
                                        </Button>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="p-8 space-y-6">
                                {insights.map((insight) => (
                                    <div key={insight.id} className={`${insight.color} p-6 rounded-2xl border-2 flex gap-4 transition-transform hover:scale-[1.01]`}>
                                        <div className="shrink-0">{insight.icon}</div>
                                        <div>
                                            <h4 className="font-bold text-slate-800 mb-1">{insight.title}</h4>
                                            <p className="text-sm text-slate-600 leading-relaxed">{insight.description}</p>
                                        </div>
                                    </div>
                                ))}

                                <div className="pt-4">
                                    <Button className="w-full rounded-2xl h-14 font-fredoka shadow-vibrant gap-2">
                                        <FileText className="w-5 h-5" />
                                        Generate Full Summary Report
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>

                        <section className="bg-indigo-600 rounded-[2rem] p-6 text-white relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="text-xl font-fredoka mb-2">Therapeutic AI Chat</h3>
                                <p className="opacity-90 text-sm mb-4">Ask for calming strategies, transition support, routine adjustments, and reinforcement ideas.</p>

                                <div className="bg-white/95 rounded-2xl p-4 text-slate-800 space-y-3">
                                    <div className="max-h-72 overflow-y-auto space-y-2 pr-2">
                                        {chatMessages.map((msg, idx) => (
                                            <div
                                                key={`${msg.role}-${idx}`}
                                                className={`rounded-xl px-3 py-2 text-sm break-words ${
                                                    msg.role === 'assistant'
                                                        ? 'bg-slate-100 text-slate-800'
                                                        : 'bg-indigo-100 text-indigo-900 ml-8'
                                                }`}
                                            >
                                                {msg.content}
                                            </div>
                                        ))}
                                        {chatLoading && (
                                            <div className="rounded-xl px-3 py-2 text-sm bg-slate-100 text-slate-700 flex items-center gap-2">
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                                Thinking...
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex gap-2">
                                        <Input
                                            value={chatInput}
                                            onChange={(e) => setChatInput(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    e.preventDefault();
                                                    sendChatMessage();
                                                }
                                            }}
                                            placeholder="Ask your question..."
                                            className="bg-white border-slate-200 text-slate-800 placeholder:text-slate-400 focus:border-indigo-400"
                                        />
                                        <Button
                                            type="button"
                                            variant="default"
                                            className="rounded-xl font-bold bg-indigo-600 hover:bg-indigo-700"
                                            disabled={chatLoading || !chatInput.trim()}
                                            onClick={sendChatMessage}
                                        >
                                            <Send className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute right-[-20px] bottom-[-20px] w-48 h-48 opacity-10 bg-white rounded-full" />
                        </section>
                    </div>
                </main>
            </div>
        </ProtectedRoute>
    );
}
