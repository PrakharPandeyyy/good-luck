/**
 * Site configuration — single source of truth for contact, address, social.
 */

export const site = {
  name: 'Good Luck Wide Infinity Co., Ltd.',
  shortName: 'Good Luck WIC',
  url: 'https://www.goodluck-wic.com',
  founded: 2009,

  contact: {
    addressLines: [
      '1214 Mooban Phairot,',
      'Soi Bangna-Trat 27, Bangna Nuea,',
      'Bangna, Bangkok 10260,',
      'Thailand',
    ],
    phones: [
      { label: '(+66) 094 432 2926', href: 'tel:+660944322926' },
      { label: '(+66) 02-043-8595',   href: 'tel:+66020438595' },
    ],
    emails: {
      sales:     'sales@goodluck-wic.com',
      info:      'info@goodluck-wic.com',
      marketing: 'marketing@goodluck-wic.com',
    },
    mapEmbedSrc:
      'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15501.217044128!2d100.7343293!3d13.7605163!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x311d669825c4c293%3A0x8f065729745a5035!2sGOOD%20LUCK%20WIDE%20INFINITY%20CO.%2CLTD.!5e0!3m2!1sen!2sin!4v1718425076380!5m2!1sen!2sin',
  },

  social: {
    facebook: 'https://www.facebook.com/GoodLuck2009/',
  },

  formEndpoint: 'https://formspree.io/f/REPLACE_ME',
} as const