"use client";
import { useState } from 'react';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Input from '@/components/ui/Input';
import { sendContactEmail } from '@/utils/emailjs';

export default function CallToAction() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email.trim()) {
      setError('Please enter your email address');
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await sendContactEmail(email);
      
      if (result.success) {
        setSubmitSuccess(true);
        setEmail('');
        // Reset success message after 5 seconds
        setTimeout(() => {
          setSubmitSuccess(false);
        }, 5000);
      } else {
        setError(result.error || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again later.');
      console.error('Contact form error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-16 sm:py-24 text-white">
      <div className="absolute inset-0 z-0 bg-[url('/cta.webp')] bg-cover bg-center" aria-hidden="true"></div>
      <div className="absolute inset-0 z-0 bg-black/60" aria-hidden="true"></div>
      <Container className="relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Let's keep your truck loaded</h2>
          <p className="mt-3 text-white/80">Contact us now and get matched with a dedicated dispatcher. Fast response, no pressure.</p>
        </div>
        <div className="mx-auto mt-8 max-w-xl">
          {submitSuccess ? (
            <div className="p-4 bg-green-500/20 border border-green-400 rounded-lg text-center">
              <p className="text-green-200 font-medium">Thank you! We'll be in touch soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
              <Input 
                type="email" 
                placeholder="Your email" 
                label="" 
                required 
                className="sm:flex-1" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting}
              />
              <Button 
                size="md" 
                variant="secondary" 
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Contact us'}
              </Button>
            </form>
          )}
          {error && (
            <div className="mt-3 p-3 bg-red-500/20 border border-red-400 rounded-lg text-center">
              <p className="text-red-200 text-sm">{error}</p>
            </div>
          )}
          <div className="mt-4 text-center text-sm text-white">
            Or reach us directly: <a href="tel:+19543864005" className="underline text-white">(954) 386-4005</a> · <a href="mailto:info@truckspine.com" className="underline text-white">info@truckspine.com</a>
          </div>
        </div>
      </Container>
    </section>
  );
}


