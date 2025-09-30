
'use strict';

module.exports = {
  async submit(ctx) {
    const { name, email, mobile, service, message } = ctx.request.body || {};

    // Basic guard (optional)
    if (!name || !email || !message) {
      return ctx.badRequest('name, email and message are required');
    }

    // 1) Send to your internal mailbox
    await strapi.plugin('email').service('email').send({
      to: 'fawasmakkar303@gmail.com', // where you want to receive enquiries
      replyTo: email,
      subject: 'New website enquiry',
      text: [
        'New website enquiry',
        `Name: ${name}`,
        `Email: ${email}`,
        `Mobile: ${mobile || ''}`,
        `Service: ${service || ''}`,
        `Message: ${message}`,
      ].join('\n'),
    });

    // 2) (Optional) Auto-acknowledge the user
    // await strapi.plugin('email').service('email').send({
    //   to: email,
    //   subject: 'We received your message',
    //   text: `Hi ${name}, thanks for contacting us. We’ll get back to you shortly.`,
    // });

    ctx.send({ ok: true });
  },
};

