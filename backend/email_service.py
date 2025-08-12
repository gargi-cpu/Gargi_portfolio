import smtplib
import ssl
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from typing import Dict, Any
import os
from datetime import datetime
import logging

logger = logging.getLogger(__name__)

class EmailService:
    def __init__(self):
        # For portfolio demo, we'll use Gmail SMTP
        # In production, you'd use services like SendGrid, Mailgun, etc.
        self.smtp_server = "smtp.gmail.com"
        self.port = 587  # For starttls
        
        # These should be set in environment variables
        self.sender_email = os.environ.get('EMAIL_SENDER', 'your-email@gmail.com')
        self.sender_password = os.environ.get('EMAIL_PASSWORD', '')
        self.recipient_email = os.environ.get('RECIPIENT_EMAIL', 'gargisingh402@gmail.com')
    
    def send_contact_email(self, contact_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Send contact form email
        """
        try:
            # Create message
            message = MIMEMultipart("alternative")
            message["Subject"] = f"Portfolio Contact: {contact_data['subject']}"
            message["From"] = self.sender_email
            message["To"] = self.recipient_email
            
            # Create the HTML content
            html_content = f"""
            <html>
              <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                  <h2 style="color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 10px;">
                    New Contact Form Submission
                  </h2>
                  
                  <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3 style="margin-top: 0; color: #1e293b;">Contact Information</h3>
                    <p><strong>Name:</strong> {contact_data['name']}</p>
                    <p><strong>Email:</strong> {contact_data['email']}</p>
                    <p><strong>Subject:</strong> {contact_data['subject']}</p>
                  </div>
                  
                  <div style="background-color: #ffffff; padding: 20px; border-left: 4px solid #2563eb; margin: 20px 0;">
                    <h3 style="margin-top: 0; color: #1e293b;">Message</h3>
                    <p style="white-space: pre-wrap;">{contact_data['message']}</p>
                  </div>
                  
                  <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0; font-size: 14px; color: #64748b;">
                    <p>Sent from Gargi Singh's Portfolio Website</p>
                    <p>Timestamp: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}</p>
                  </div>
                </div>
              </body>
            </html>
            """
            
            # Create plain text version
            text_content = f"""
            New Contact Form Submission
            
            Name: {contact_data['name']}
            Email: {contact_data['email']}
            Subject: {contact_data['subject']}
            
            Message:
            {contact_data['message']}
            
            Sent from Gargi Singh's Portfolio Website
            Timestamp: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}
            """
            
            # Turn these into plain/html MIMEText objects
            part1 = MIMEText(text_content, "plain")
            part2 = MIMEText(html_content, "html")
            
            # Add HTML/plain-text parts to MIMEMultipart message
            message.attach(part1)
            message.attach(part2)
            
            # For demo purposes, if no email credentials are provided,
            # we'll log the email content instead of actually sending it
            if not self.sender_password or self.sender_password == '':
                logger.info("EMAIL DEMO MODE - Email content:")
                logger.info(f"To: {self.recipient_email}")
                logger.info(f"Subject: {message['Subject']}")
                logger.info(f"Content: {text_content}")
                
                return {
                    "success": True, 
                    "message": "Email logged successfully (demo mode)",
                    "demo_mode": True
                }
            
            # Create secure connection and send email
            context = ssl.create_default_context()
            with smtplib.SMTP(self.smtp_server, self.port) as server:
                server.starttls(context=context)
                server.login(self.sender_email, self.sender_password)
                text = message.as_string()
                server.sendmail(self.sender_email, self.recipient_email, text)
            
            return {"success": True, "message": "Email sent successfully"}
            
        except Exception as e:
            logger.error(f"Failed to send email: {str(e)}")
            return {"success": False, "message": f"Failed to send email: {str(e)}"}
    
    def send_auto_reply(self, contact_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Send auto-reply to the person who submitted the contact form
        """
        try:
            if not self.sender_password or self.sender_password == '':
                return {"success": True, "demo_mode": True}
                
            message = MIMEMultipart("alternative")
            message["Subject"] = "Thank you for contacting Gargi Singh"
            message["From"] = self.sender_email
            message["To"] = contact_data['email']
            
            html_content = f"""
            <html>
              <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                  <h2 style="color: #2563eb;">Thank you for reaching out!</h2>
                  
                  <p>Hi {contact_data['name']},</p>
                  
                  <p>Thank you for your message regarding "<strong>{contact_data['subject']}</strong>". 
                  I have received your inquiry and will get back to you as soon as possible.</p>
                  
                  <p>In the meantime, feel free to:</p>
                  <ul>
                    <li>Check out my projects on <a href="https://github.com/gargi-cpu">GitHub</a></li>
                    <li>Connect with me on <a href="https://www.linkedin.com/in/gargisingh-62ab82315/">LinkedIn</a></li>
                  </ul>
                  
                  <p>Best regards,<br>
                  <strong>Gargi Singh</strong><br>
                  Computer Science Engineering Student<br>
                  Full Stack Developer & AI Enthusiast</p>
                </div>
              </body>
            </html>
            """
            
            text_content = f"""
            Hi {contact_data['name']},
            
            Thank you for your message regarding "{contact_data['subject']}". 
            I have received your inquiry and will get back to you as soon as possible.
            
            Best regards,
            Gargi Singh
            Computer Science Engineering Student
            Full Stack Developer & AI Enthusiast
            """
            
            part1 = MIMEText(text_content, "plain")
            part2 = MIMEText(html_content, "html")
            message.attach(part1)
            message.attach(part2)
            
            context = ssl.create_default_context()
            with smtplib.SMTP(self.smtp_server, self.port) as server:
                server.starttls(context=context)
                server.login(self.sender_email, self.sender_password)
                text = message.as_string()
                server.sendmail(self.sender_email, contact_data['email'], text)
            
            return {"success": True, "message": "Auto-reply sent successfully"}
            
        except Exception as e:
            logger.error(f"Failed to send auto-reply: {str(e)}")
            return {"success": False, "message": f"Failed to send auto-reply: {str(e)}"}

# Create a singleton instance
email_service = EmailService()