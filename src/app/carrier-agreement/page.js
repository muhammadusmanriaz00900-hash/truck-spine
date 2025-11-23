"use client";
import { useState } from 'react';
import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';
import Container from '@/components/ui/Container';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { sendCarrierAgreementEmail } from '@/utils/emailjs';

export default function CarrierAgreementPage() {
  const [formData, setFormData] = useState({
    companyName: '',
    dba: '',
    zipCode: '',
    phoneNumber: '',
    email: '',
    mcNumber: '',
    factorInvoices: '',
    equipment: '',
    additionalNotes: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company name is required';
    }
    if (!formData.zipCode.trim()) {
      newErrors.zipCode = 'ZIP Code is required';
    }
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.mcNumber.trim()) {
      newErrors.mcNumber = 'MC Number is required';
    }
    if (!formData.factorInvoices) {
      newErrors.factorInvoices = 'Please select an option';
    }
    if (!formData.equipment.trim()) {
      newErrors.equipment = 'Equipment information is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    
    try {
      const result = await sendCarrierAgreementEmail(formData);
      
      if (result.success) {
        setSubmitSuccess(true);
        // Reset form after successful submission
        setFormData({
          companyName: '',
          dba: '',
          zipCode: '',
          phoneNumber: '',
          email: '',
          mcNumber: '',
          factorInvoices: '',
          equipment: '',
          additionalNotes: ''
        });
      } else {
        // Show error message
        setErrors({ 
          submit: result.error || 'Failed to submit form. Please try again.' 
        });
      }
    } catch (err) {
      console.error('Carrier agreement form error:', err);
      setErrors({ 
        submit: 'An error occurred. Please try again later.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 py-12 sm:py-16">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h1 className="text-3xl font-bold sm:text-4xl text-center mb-8">Carrier Agreement</h1>
            
            {/* SMS Communication Consent */}
            <div className="mb-8 p-6 bg-card rounded-lg border border-border">
              <h2 className="text-xl font-semibold mb-4">SMS Communication Consent</h2>
              <p className="text-sm text-foreground leading-relaxed">
                By submitting this form and providing your phone number, you agree that Truck Spine may
                contact you via SMS text messages. Standard messaging and data rates may apply. Message
                frequency may vary. For assistance, reply <span className="font-bold">HELP</span> at any time. If you wish to stop receiving text
                messages, simply reply <span className="font-bold">STOP</span> to opt out. Please review our Privacy Policy for details on how
                your information is used and protected.
              </p>
            </div>

            {/* Form */}
            {submitSuccess ? (
              <div className="p-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-center">
                <h3 className="text-xl font-semibold text-green-800 dark:text-green-200 mb-2">Thank You!</h3>
                <p className="text-green-700 dark:text-green-300">
                  Your carrier agreement form has been submitted successfully. We'll be in touch soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Company Name */}
                <Input
                  type="text"
                  name="companyName"
                  label="Enter your company name"
                  placeholder="Company name goes here"
                  required
                  value={formData.companyName}
                  onChange={handleChange}
                  className={errors.companyName ? 'border-red-500' : ''}
                />
                {errors.companyName && (
                  <p className="text-sm text-red-600 mt-1">{errors.companyName}</p>
                )}

                {/* DBA */}
                <Input
                  type="text"
                  name="dba"
                  label="DBA (if applicable)"
                  placeholder="Enter DBA name"
                  value={formData.dba}
                  onChange={handleChange}
                />

                {/* ZIP Code */}
                <Input
                  type="text"
                  name="zipCode"
                  label="ZIP Code"
                  placeholder="Enter ZIP Code"
                  required
                  value={formData.zipCode}
                  onChange={handleChange}
                  className={errors.zipCode ? 'border-red-500' : ''}
                />
                {errors.zipCode && (
                  <p className="text-sm text-red-600 mt-1">{errors.zipCode}</p>
                )}

                {/* Phone Number */}
                <Input
                  type="tel"
                  name="phoneNumber"
                  label="Phone Number"
                  placeholder="Enter your phone number"
                  required
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className={errors.phoneNumber ? 'border-red-500' : ''}
                />
                {errors.phoneNumber && (
                  <p className="text-sm text-red-600 mt-1">{errors.phoneNumber}</p>
                )}

                {/* Email Address */}
                <Input
                  type="email"
                  name="email"
                  label="Email Address"
                  placeholder="Email for communication"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'border-red-500' : ''}
                />
                {errors.email && (
                  <p className="text-sm text-red-600 mt-1">{errors.email}</p>
                )}

                {/* MC Number */}
                <Input
                  type="text"
                  name="mcNumber"
                  label="MC#"
                  placeholder="Enter your MC Number"
                  required
                  value={formData.mcNumber}
                  onChange={handleChange}
                  className={errors.mcNumber ? 'border-red-500' : ''}
                />
                {errors.mcNumber && (
                  <p className="text-sm text-red-600 mt-1">{errors.mcNumber}</p>
                )}

                {/* Do you factor your invoices? */}
                <div>
                  <label className="mb-1 block text-sm font-medium text-foreground">
                    Do you factor your invoices? <span className="text-red-600">*</span>
                  </label>
                  <div className="mt-2 space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="factorInvoices"
                        value="yes"
                        checked={formData.factorInvoices === 'yes'}
                        onChange={handleChange}
                        className="w-4 h-4 text-primary border-border focus:ring-primary"
                      />
                      <span className="text-foreground">Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="factorInvoices"
                        value="no"
                        checked={formData.factorInvoices === 'no'}
                        onChange={handleChange}
                        className="w-4 h-4 text-primary border-border focus:ring-primary"
                      />
                      <span className="text-foreground">No</span>
                    </label>
                  </div>
                  {errors.factorInvoices && (
                    <p className="text-sm text-red-600 mt-1">{errors.factorInvoices}</p>
                  )}
                </div>

                {/* Type and Number of Equipment */}
                <div>
                  <label htmlFor="equipment" className="mb-1 block text-sm font-medium text-foreground">
                    Type and Number of Equipment You Operate <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="equipment"
                    name="equipment"
                    placeholder="List the equipment you have (e.g., 2 Dry Vans, 1 Flatbed, 1 Box Truck, etc.)"
                    required
                    value={formData.equipment}
                    onChange={handleChange}
                    rows={4}
                    className={`w-full rounded-md border ${
                      errors.equipment ? 'border-red-500' : 'border-border'
                    } bg-background px-3 py-2 text-muted-foreground shadow-sm placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring`}
                  />
                  {errors.equipment && (
                    <p className="text-sm text-red-600 mt-1">{errors.equipment}</p>
                  )}
                </div>

                {/* Additional Information or Notes */}
                <div>
                  <label htmlFor="additionalNotes" className="mb-1 block text-sm font-medium text-foreground">
                    Additional Information or Notes
                  </label>
                  <textarea
                    id="additionalNotes"
                    name="additionalNotes"
                    placeholder="Any additional details you'd like to provide"
                    value={formData.additionalNotes}
                    onChange={handleChange}
                    rows={4}
                    className="w-full rounded-md border border-border bg-background px-3 py-2 text-muted-foreground shadow-sm placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                {/* Submit Error Message */}
                {errors.submit && (
                  <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                    <p className="text-sm text-red-700 dark:text-red-300">{errors.submit}</p>
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-4">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Your Carrier Agreement'}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </Container>
      </div>
      <Footer />
    </main>
  );
}

