// Email templates for different notifications

exports.leaveApprovalTemplate = (studentName, fromDate, toDate, status, reason) => {
    const statusColor = status === 'Approved' ? '#10b981' : '#ef4444';
    const statusText = status === 'Approved' ? '✅ Approved' : '❌ Rejected';

    return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #2563eb; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background-color: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
        .status { font-size: 24px; font-weight: bold; color: ${statusColor}; margin: 20px 0; }
        .info-box { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid #2563eb; }
        .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🏠 Smart Hostel Management System</h1>
        </div>
        <div class="content">
          <h2>Leave Request Update</h2>
          <p>Dear ${studentName},</p>
          <div class="status">${statusText}</div>
          <div class="info-box">
            <p><strong>Leave Period:</strong></p>
            <p>From: ${new Date(fromDate).toLocaleDateString()}</p>
            <p>To: ${new Date(toDate).toLocaleDateString()}</p>
          </div>
          ${reason ? `<div class="info-box"><p><strong>Reason:</strong> ${reason}</p></div>` : ''}
          <p>Please contact the warden office if you have any questions.</p>
        </div>
        <div class="footer">
          <p>This is an automated message from SHMS. Please do not reply.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

exports.complaintStatusTemplate = (studentName, complaintId, category, status, resolutionNote) => {
    const statusColors = {
        Pending: '#f59e0b',
        InProgress: '#3b82f6',
        Resolved: '#10b981'
    };

    return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #2563eb; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background-color: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
        .status-badge { display: inline-block; padding: 8px 16px; border-radius: 20px; background-color: ${statusColors[status]}; color: white; font-weight: bold; }
        .info-box { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid #2563eb; }
        .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🏠 Smart Hostel Management System</h1>
        </div>
        <div class="content">
          <h2>Complaint Status Update</h2>
          <p>Dear ${studentName},</p>
          <p>Your complaint has been updated:</p>
          <div class="info-box">
            <p><strong>Complaint ID:</strong> ${complaintId}</p>
            <p><strong>Category:</strong> ${category}</p>
            <p><strong>Status:</strong> <span class="status-badge">${status}</span></p>
          </div>
          ${resolutionNote ? `<div class="info-box"><p><strong>Resolution Note:</strong> ${resolutionNote}</p></div>` : ''}
          <p>Thank you for your patience.</p>
        </div>
        <div class="footer">
          <p>This is an automated message from SHMS. Please do not reply.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

exports.leaveRequestNotificationTemplate = (studentName, fromDate, toDate, reason) => {
    return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #2563eb; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background-color: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
        .info-box { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid #2563eb; }
        .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🏠 Smart Hostel Management System</h1>
        </div>
        <div class="content">
          <h2>New Leave Request - Approval Required</h2>
          <p>A new leave request has been submitted:</p>
          <div class="info-box">
            <p><strong>Student:</strong> ${studentName}</p>
            <p><strong>From:</strong> ${new Date(fromDate).toLocaleDateString()}</p>
            <p><strong>To:</strong> ${new Date(toDate).toLocaleDateString()}</p>
            <p><strong>Reason:</strong> ${reason}</p>
          </div>
          <p>Please review and approve/reject this request in the SHMS portal.</p>
        </div>
        <div class="footer">
          <p>This is an automated message from SHMS. Please do not reply.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};
