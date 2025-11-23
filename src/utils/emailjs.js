import emailjs from '@emailjs/browser';

/**
 * Send email via EmailJS
 * @param {string} serviceId - EmailJS Service ID
 * @param {string} templateId - EmailJS Template ID
 * @param {Object} templateParams - Template parameters object
 * @returns {Promise} EmailJS response
 */
export const sendEmail = async (serviceId, templateId, templateParams) => {
  try {
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!publicKey) {
      throw new Error('EmailJS Public Key is not configured');
    }

    if (!serviceId || !templateId) {
      throw new Error('EmailJS Service ID and Template ID are required');
    }

    // Send email using EmailJS (public key is passed as the 4th parameter)
    const response = await emailjs.send(serviceId, templateId, templateParams, publicKey);
    return { success: true, response };
  } catch (error) {
    console.error('EmailJS Error:', error);
    return { 
      success: false, 
      error: error.text || error.message || 'Failed to send email' 
    };
  }
};

/**
 * Send contact form email (CallToAction form)
 * @param {string} email - User's email address
 * @returns {Promise} EmailJS response
 */
export const sendContactEmail = async (email) => {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  
  if (!serviceId || !templateId) {
    throw new Error('EmailJS Service ID and Template ID are not configured');
  }

  const templateParams = {
    to_email: 'info@truckspine.com',
    from_email: email,
    user_email: email,
    timestamp: new Date().toLocaleString(),
    message: `New contact form submission from ${email}`,
  };

  return await sendEmail(serviceId, templateId, templateParams);
};

/**
 * Send carrier agreement form email
 * @param {Object} formData - Form data object
 * @returns {Promise} EmailJS response
 */
export const sendCarrierAgreementEmail = async (formData) => {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  // Use separate template ID for carrier agreement if available, otherwise use the main template ID
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_CARRIER_TEMPLATE_ID || process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  
  if (!serviceId || !templateId) {
    throw new Error('EmailJS Service ID and Template ID are not configured');
  }

  const templateParams = {
    to_email: 'info@truckspine.com',
    company_name: formData.companyName || '',
    dba: formData.dba || 'N/A',
    zip_code: formData.zipCode || '',
    phone_number: formData.phoneNumber || '',
    email: formData.email || '',
    mc_number: formData.mcNumber || '',
    factor_invoices: formData.factorInvoices || '',
    equipment: formData.equipment || '',
    additional_notes: formData.additionalNotes || 'None',
    timestamp: new Date().toLocaleString(),
  };

  return await sendEmail(serviceId, templateId, templateParams);
};

