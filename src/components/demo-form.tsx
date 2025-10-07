'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { submitDemoRequest } from '@/app/actions';
import * as React from 'react';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  propertyName: z.string().min(1, { message: 'Please add your property name so we can tailor the demo.' }),
  roomsCount: z.string().min(1, { message: 'Please select the number of rooms.' }),
  currentSystems: z.string().optional(),
  preferredDateTime: z.date({
    required_error: 'A preferred date is required.',
  }),
  notes: z.string().optional(),
});

export default function DemoForm() {
    const { toast } = useToast();
    const [isPending, startTransition] = React.useTransition();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: '',
            email: '',
            propertyName: '',
            roomsCount: '',
            currentSystems: '',
            notes: '',
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        startTransition(async () => {
            const result = await submitDemoRequest({
                ...values,
                preferredDateTime: values.preferredDateTime.toISOString(),
            });

            if (result.success) {
                toast({
                    title: 'Demo Request Sent!',
                    description: 'Thanks! We’ll confirm your demo within one business day.',
                });
                form.reset();
            } else {
                toast({
                    variant: 'destructive',
                    title: 'Something went wrong.',
                    description: result.error || 'Could not submit your request. Please try again.',
                });
            }
        });
    }

  return (
    <Card className="w-full rounded-2xl shadow-xl">
        <CardHeader>
            <CardTitle>Request a Demo</CardTitle>
            <CardDescription>See how our HMS can work for you.</CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                                <Input placeholder="John Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <Input placeholder="john.doe@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                <FormField
                    control={form.control}
                    name="propertyName"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Property Name</FormLabel>
                        <FormControl>
                            <Input placeholder="The Grand Resort" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="roomsCount"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Number of Rooms</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a range" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                <SelectItem value="1-50">1-50</SelectItem>
                                <SelectItem value="51-100">51-100</SelectItem>
                                <SelectItem value="101-200">101-200</SelectItem>
                                <SelectItem value="200+">200+</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="preferredDateTime"
                        render={({ field }) => (
                            <FormItem className="flex flex-col">
                            <FormLabel>Preferred Demo Date</FormLabel>
                            <Popover>
                                <PopoverTrigger asChild>
                                <FormControl>
                                    <Button
                                    variant={"outline"}
                                    className={cn(
                                        "w-full pl-3 text-left font-normal",
                                        !field.value && "text-muted-foreground"
                                    )}
                                    >
                                    {field.value ? (
                                        format(field.value, "PPP")
                                    ) : (
                                        <span>Pick a date</span>
                                    )}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                    </Button>
                                </FormControl>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                    mode="single"
                                    selected={field.value}
                                    onSelect={field.onChange}
                                    disabled={(date) =>
                                        date < new Date(new Date().setDate(new Date().getDate() - 1))
                                    }
                                    initialFocus
                                />
                                </PopoverContent>
                            </Popover>
                            <FormMessage />
                            </FormItem>
                        )}
                     />
                </div>
                <FormField
                    control={form.control}
                    name="currentSystems"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Current systems (optional)</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., Opera, Excel, paper" {...field} />
                        </FormControl>
                        <FormDescription>What PMS or other systems are you currently using?</FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="notes"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Additional Notes (optional)</FormLabel>
                        <FormControl>
                            <Textarea placeholder="Anything else you'd like us to know?" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />

                <Button type="submit" className="w-full" size="lg" disabled={isPending}>
                    {isPending ? 'Submitting...' : 'Book My Demo'}
                </Button>
                </form>
            </Form>
        </CardContent>
    </Card>
  );
}
