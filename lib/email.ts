// import { Resend } from 'resend'; // Commented out for now - will be enabled later

interface RSVPEmailData {
  name: string;
  email: string;
  phone?: string;
  guests: number;
  attending: 'yes' | 'no';
  dietary?: string;
  message?: string;
}

export async function sendRSVPEmail(data: RSVPEmailData) {
  // Mock email functionality for UI development
  // TODO: Enable Resend integration later
  console.log('📧 RSVP Submission (Mock):', data);
  
  const recipientEmail = process.env.RECIPIENT_EMAIL || 'your-email@example.com';

  const emailContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #FFFAF0;">
      <div style="background: linear-gradient(135deg, #FFB6C1 0%, #B2C9AB 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
        <h1 style="color: white; margin: 0; font-family: 'Georgia', serif;">New RSVP Response</h1>
      </div>
      
      <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
        <h2 style="color: #2C3E50; border-bottom: 2px solid #FFB6C1; padding-bottom: 10px;">Guest Details</h2>
        
        <table style="width: 100%; margin: 20px 0;">
          <tr>
            <td style="padding: 10px 0; color: #2C3E50; font-weight: bold; width: 40%;">Name:</td>
            <td style="padding: 10px 0; color: #2C3E50;">${data.name}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #2C3E50; font-weight: bold;">Email:</td>
            <td style="padding: 10px 0; color: #2C3E50;">${data.email}</td>
          </tr>
          ${data.phone ? `
          <tr>
            <td style="padding: 10px 0; color: #2C3E50; font-weight: bold;">Phone:</td>
            <td style="padding: 10px 0; color: #2C3E50;">${data.phone}</td>
          </tr>
          ` : ''}
          <tr>
            <td style="padding: 10px 0; color: #2C3E50; font-weight: bold;">Attending:</td>
            <td style="padding: 10px 0;">
              <span style="background-color: ${data.attending === 'yes' ? '#B2C9AB' : '#FFB6C1'}; color: white; padding: 5px 15px; border-radius: 20px; font-weight: bold;">
                ${data.attending === 'yes' ? 'YES' : 'NO'}
              </span>
            </td>
          </tr>
          ${data.attending === 'yes' ? `
          <tr>
            <td style="padding: 10px 0; color: #2C3E50; font-weight: bold;">Number of Guests:</td>
            <td style="padding: 10px 0; color: #2C3E50;">${data.guests}</td>
          </tr>
          ${data.dietary ? `
          <tr>
            <td style="padding: 10px 0; color: #2C3E50; font-weight: bold;">Dietary Restrictions:</td>
            <td style="padding: 10px 0; color: #2C3E50;">${data.dietary}</td>
          </tr>
          ` : ''}
          ` : ''}
        </table>
        
        ${data.message ? `
        <div style="margin-top: 20px;">
          <h3 style="color: #2C3E50; border-bottom: 2px solid #B2C9AB; padding-bottom: 10px;">Message:</h3>
          <p style="color: #2C3E50; line-height: 1.6; padding: 15px; background-color: #f9f9f9; border-left: 4px solid #D4AF37; border-radius: 4px;">
            ${data.message}
          </p>
        </div>
        ` : ''}
        
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; text-align: center; color: #888; font-size: 12px;">
          <p>This RSVP was submitted through your wedding website</p>
        </div>
      </div>
    </div>
  `;

  // Simulate email sending delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // For now, just log the email that would be sent
  console.log('📧 Email would be sent to:', recipientEmail);
  console.log('📋 Subject:', `Wedding RSVP: ${data.name} - ${data.attending === 'yes' ? 'Attending' : 'Not Attending'}`);
  
  return { 
    success: true, 
    data: { 
      id: 'mock-' + Date.now(),
      message: 'RSVP received successfully (Mock mode - Email will be sent when Resend is configured)'
    } 
  };
  
  /* 
  // TODO: Uncomment this when ready to enable Resend
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { data: responseData, error } = await resend.emails.send({
      from: 'Wedding RSVP <onboarding@resend.dev>',
      to: [recipientEmail],
      subject: `Wedding RSVP: ${data.name} - ${data.attending === 'yes' ? 'Attending' : 'Not Attending'}`,
      html: emailContent,
      replyTo: data.email,
    });

    if (error) {
      console.error('Resend error:', error);
      throw new Error('Failed to send email');
    }

    return { success: true, data: responseData };
  } catch (error) {
    console.error('Email sending error:', error);
    throw error;
  }
  */
}
