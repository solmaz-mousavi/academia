"use client";
import Input from "@/components/modules/form/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import Button from "@/components/modules/form/button";
import axios from "axios";
import { contactSchema } from "@/schemas/contact.schema";
import Textarea from "@/components/modules/form/textarea";

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      await axios.post("/api/contact", data, {
        withCredentials: true,
      });
      router.push("/");
      toast.success("Your message sent successfully.");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const result = error.response?.data;

        if (result?.errors) {
          const fields = ["name", "email", "phone", "message"] as const;
          fields.forEach((field) => {
            const message = result.errors[field]?.[0];

            if (message) {
              setError(field, {
                type: "server",
                message,
              });
            }
          });
        } else {
          toast.error(
            result?.message || "sending message failed. Please try again.",
          );
        }
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div className="w-full mx-auto p-10 px-10 bg-pureBackground rounded-sm shadow">
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          {...register("name")}
          name="name"
          error={errors.name?.message}
          placeholder="Your Name"
        />
        <Input
          {...register("email")}
          name="email"
          error={errors.email?.message}
          placeholder="Email"
        />
        <Input
          {...register("phone")}
          name="phone"
          error={errors.phone?.message}
          placeholder="Phone"
        />
        <Textarea
          {...register("message")}
          name="message"
          error={errors.message?.message}
          placeholder="Message"
        />
        <Button type="submit" disable={isSubmitting}>
          send message
        </Button>
      </form>
    </div>
  );
}
