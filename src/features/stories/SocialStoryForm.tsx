import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BookOpen, Sparkles, Loader2 } from 'lucide-react';
import { getEmojiForText } from '@/utils/emojiMapper';
import { generateSocialStoryWithMistral } from '@/utils/mistral';
import { toast } from 'sonner';

export interface StoryStep {
    step: number;
    title: string;
    text: string;
    emotionSupport: string;
    emoji: string;
}

interface SocialStoryFormProps {
    onGenerate: (story: StoryStep[]) => void;
}

export const SocialStoryForm: React.FC<SocialStoryFormProps> = ({ onGenerate }) => {
    const [topic, setTopic] = useState('');
    const [age, setAge] = useState('5');
    const [loading, setLoading] = useState(false);

    const generateStory = async () => {
        if (!topic.trim()) {
            toast.error('Please enter a topic');
            return;
        }

        setLoading(true);
        try {
            const childAge = parseInt(age);
            const story = await generateSocialStoryWithMistral(topic, childAge);
            onGenerate(story);
            toast.success('Story generated successfully!');
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Failed to generate story';
            toast.error(message);
            console.error('Error generating story:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="rounded-[2rem] border-none shadow-sm bg-white/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="font-fredoka text-2xl flex items-center gap-2">
                    <BookOpen className="text-secondary" />
                    Create Social Story
                </CardTitle>
                <CardDescription>
                    Generate a custom 5-step story for any situation.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="topic">What's the topic?</Label>
                    <Input
                        id="topic"
                        placeholder="e.g., Going to the Dentist, First Day of School"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="rounded-xl border-white bg-white/50 focus:bg-white"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="age">Child's Age</Label>
                    <Select value={age} onValueChange={setAge}>
                        <SelectTrigger id="age" className="rounded-xl border-white bg-white/50">
                            <SelectValue placeholder="Select age" />
                        </SelectTrigger>
                        <SelectContent>
                            {[3, 4, 5, 6, 7, 8, 9, 10].map(a => (
                                <SelectItem key={a} value={a.toString()}>{a} years old</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <Button
                    onClick={generateStory}
                    disabled={!topic || loading}
                    className="w-full rounded-xl h-12 font-fredoka shadow-vibrant gap-2"
                >
                    {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
                    Generate Story
                </Button>
            </CardContent>
        </Card>
    );
};
