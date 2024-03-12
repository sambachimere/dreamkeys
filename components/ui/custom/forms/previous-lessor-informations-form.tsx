'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/use-toast';

const formSchema = z.object({
  first_name: z.string(),
  last_name: z.string(),
  email: z.string(),
  phone: z.string(),
});

export function PreviousLessorInformationsForm() {
  const [loading, setLoading] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {},
  });

  async function onSubmit(values: z.infer<typeof formSchema>, event: any) {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        body: JSON.stringify(values),
      });
      const result = await response.json();
      console.log('onSubmit: ', result);
      toast({
        title: 'Votre message a été envoyé avec succès!',
        description: 'Nous vous répondrons dans les plus brefs délais.',
      });
    } catch (error) {
      // console.error(error);
      // throw new Error(error);
      toast({
        title: "Une erreur est survenue lors de l'envoi du formulaire.",
        description:
          'Veuillez réessayer ou nous écrire à contact@icea-assurances.fr',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="">
      <div className="border-egBlack rounded-[24px] border-[3px] border-[#231F20] bg-[#F7F7F7] p-5">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="first_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-semibold">
                      Prénom
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Claire"
                        className="border-white placeholder:text-[#C2C2C2]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="last_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-semibold">Nom</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Du Blanc"
                        className="border-white placeholder:text-[#C2C2C2]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-semibold">
                      Adresse email
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="claire@mail.com"
                        className="border-white placeholder:text-[#C2C2C2]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-semibold">
                      Téléphone
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Numéro de téléphone"
                        className="border-white placeholder:text-[#C2C2C2]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            {/* <Button type="submit" className="bg-egBlue hover:bg-egBlue h-14 w-full px-5 text-xl">
              {loading ? "Envoi..." : "Envoyer"}
            </Button> */}
          </form>
        </Form>
      </div>
    </div>
  );
}
