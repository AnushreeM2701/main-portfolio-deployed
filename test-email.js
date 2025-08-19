// Simple test script to verify email functionality
// Run with: node test-email.js (after setting up your API key)

const { Resend } = require('resend');

const resend = new Resend('re_RzBDD6ws_3ZtjQdMS2DufDRnJfVFUqpD7');

async function testEmail() {
  try {
    const response = await resend.emails.send({
      from: 'Test <onboarding@resend.dev>',
      to: ['anumahesh2701@gmail.com'],
      subject: 'Test Email from Portfolio',
      html: '<p>This is a test email to verify your setup is working.</p>'
    });
    
    console.log('Email sent successfully:', response);
  } catch (error) {
    console.error('Error sending email:', error);
  }
}

testEmail();
