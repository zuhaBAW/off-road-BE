// export default () => ({});
module.exports = {
  email: {
    config: {
      provider: '@strapi/provider-email-nodemailer',
      providerOptions: {
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: {
          user: 'fawascm303@gmail.com',
          pass: 'nbrn vckr eiyv axqz',
        }
      },
      settings: {
        defaultFrom: "fawascm303@gmail.com",
        defaultReplyTo: "zohabawahid@gmail.com"
      }
    }
  }
};

