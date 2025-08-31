'use client';

import Footer from '@/components/footer';
import Navbar from '@/components/navbar';
import { useForm } from 'react-hook-form';
import {
  Form,
  FormControl,
  FormField,
  FormDescription,
  FormMessage,
  FormItem,
  FormLabel,
} from '@/components/ui/form';
import Input from '@/components/form/Input';

const ContactUs = () => {
  const form = useForm();

  return (
    <div className="bg-[#050512]">
      <Navbar />
      <main className="py-32 px-8 text-white">
        <div className="border border-white rounded-[8px] p-6 flex items-center justify-around h-[400px] gap-6">
          <div>
            <div className="text-xl font-semibold">Contact Us</div>
            <Form {...form}>
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Username</FormLabel>
                    <FormControl>
                      <Input placeholder="shadcn" {...field} />
                    </FormControl>
                    <FormDescription>
                      This is your public display name.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </Form>
          </div>
          <div className="w-[1px] h-full bg-white/30" />
          <div>Company info</div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactUs;
