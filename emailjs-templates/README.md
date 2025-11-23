# EmailJS Template Setup Guide

This folder contains HTML email templates for your Truck Spine website forms. Follow these steps to set them up in your EmailJS account.

## Step 1: Access EmailJS Dashboard

1. Go to [https://dashboard.emailjs.com](https://dashboard.emailjs.com)
2. Log in to your account

## Step 2: Create Email Service (if not already created)

1. Navigate to **Email Services** in the sidebar
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the connection steps
5. **Copy your Service ID** - you'll need this for `.env.local`

## Step 3: Create Email Templates

You need to create **TWO templates** - one for each form.

### Template 1: Contact Form Template

1. Navigate to **Email Templates** in the sidebar
2. Click **Create New Template**
3. Give it a name: `Contact Form Submission`
4. Set **To Email** to: `info@truckspine.com`
5. Set **From Name** to: `Truck Spine Website`
6. Set **Subject** to: `New Contact Form Submission - {{user_email}}`
7. Click on the **Content** tab
8. Switch to **HTML** mode (click the `</>` button)
9. Copy and paste the entire content from `contact-form-template.html`
10. Click **Save**

**Template Variables Used:**
- `{{user_email}}` - User's email address
- `{{timestamp}}` - Submission timestamp

### Template 2: Carrier Agreement Template

1. Click **Create New Template** again
2. Give it a name: `Carrier Agreement Submission`
3. Set **To Email** to: `info@truckspine.com`
4. Set **From Name** to: `Truck Spine Website`
5. Set **Subject** to: `New Carrier Agreement - {{company_name}}`
6. Click on the **Content** tab
7. Switch to **HTML** mode
8. Copy and paste the entire content from `carrier-agreement-template.html`
9. Click **Save**

**Template Variables Used:**
- `{{company_name}}` - Company name
- `{{dba}}` - DBA (if applicable)
- `{{zip_code}}` - ZIP Code
- `{{phone_number}}` - Phone number
- `{{email}}` - Email address
- `{{mc_number}}` - MC Number
- `{{factor_invoices}}` - Yes/No
- `{{equipment}}` - Equipment details
- `{{additional_notes}}` - Additional notes
- `{{timestamp}}` - Submission timestamp

## Step 4: Get Your Public Key

1. Navigate to **Account** → **General** in the sidebar
2. Find your **Public Key**
3. **Copy this key** - you'll need it for `.env.local`

## Step 5: Get Your Template IDs

After creating both templates:

1. Go to **Email Templates** in the sidebar
2. Click on **Contact Form Submission** template
3. **Copy the Template ID** from the URL or template settings
4. Click on **Carrier Agreement Submission** template
5. **Copy this Template ID** as well

## Step 6: Update Your Environment Variables

Update your `.env.local` file with the following (you need **TWO template IDs**):

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id_here
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_contact_form_template_id_here
NEXT_PUBLIC_EMAILJS_CARRIER_TEMPLATE_ID=your_carrier_agreement_template_id_here
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key_here
```

**Important Notes:**
- You use the **same Service ID** for both forms
- You need **TWO different Template IDs**:
  - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` - for the Contact Form (CallToAction)
  - `NEXT_PUBLIC_EMAILJS_CARRIER_TEMPLATE_ID` - for the Carrier Agreement Form
- The code is already configured to use separate template IDs for each form

## Template Features

- ✅ Matches your website's dark navy theme (#0D0D0D, #101726, #1E2940)
- ✅ Responsive design (works on mobile and desktop)
- ✅ Professional layout with organized sections
- ✅ Clickable email and phone links
- ✅ Company branding and contact information

## Testing

1. Fill out the contact form on your website
2. Check your `info@truckspine.com` inbox
3. Fill out the carrier agreement form
4. Verify both emails are received correctly

## Troubleshooting

- **Emails not sending?** Check that all environment variables are set correctly
- **Template variables not showing?** Make sure variable names match exactly (case-sensitive)
- **Styling looks off?** Some email clients strip CSS - the templates use inline styles for maximum compatibility

