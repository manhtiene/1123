'use client';

import About from '@/features/client/home/components/About';
import { useTranslations } from 'next-intl';

const Contact = () => {
  const t = useTranslations('Contact');

  return (
    <div className="max-w-6xl mx-auto py-10">
      <About />

      <div className="flex flex-col md:flex-row md:space-x-6">
        {/* Form Liên Hệ */}
        <form className="flex-1 space-y-3">
          <div className="flex space-x-3">
            <input
              type="text"
              placeholder={t('fullName')}
              className="flex-1 bg-gray-100 text-gray-400 text-sm px-3 py-2 placeholder-gray-400 focus:outline-none"
            />
            <input
              type="text"
              placeholder={t('phone')}
              className="flex-1 bg-gray-100 text-gray-400 text-sm px-3 py-2 placeholder-gray-400 focus:outline-none"
            />
          </div>
          <input
            type="email"
            placeholder="Email"
            className="w-full bg-gray-100 text-gray-400 text-sm px-3 py-2 placeholder-gray-400 focus:outline-none"
          />
          <input
            type="text"
            placeholder={t('address')}
            className="w-full bg-gray-100 text-gray-400 text-sm px-3 py-2 placeholder-gray-400 focus:outline-none"
          />
          <input
            type="text"
            placeholder={t('subject')}
            className="w-full bg-gray-100 text-gray-400 text-sm px-3 py-2 placeholder-gray-400 focus:outline-none"
          />
          <textarea
            placeholder={t('content')}
            rows={5}
            className="w-full bg-gray-100 text-gray-400 text-sm px-3 py-2 placeholder-gray-400 resize-none focus:outline-none"
          ></textarea>
          <button
            type="submit"
            className="w-full border border-orange-500 text-orange-500 font-semibold text-sm py-2 hover:bg-orange-50 transition"
          >
            {t('submit')}
          </button>
        </form>

        {/* Thông Tin & Google Map */}
        <div className="flex-1 mt-6 md:mt-0 space-y-4">
          <div className="border border-gray-300 p-4 text-sm text-gray-700">
            <p className="font-semibold mb-2">Mèo Food</p>
            <ul className="list-disc list-inside space-y-1">
              <li>{t('companyAddress')}</li>
              <li>{t('companyPhone')}</li>
              <li>{t('companyEmail')}</li>
            </ul>
          </div>
          <div className="border border-gray-300">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.927091927927!2d106.351927314622!3d10.02792799293609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f3a0a3a1a3d%3A0x7a1a1a1a1a1a1a1a!2zQ8O0bmcgVOG7qyBUWOG7qyBNTVYIE3hu5MgRm9vZCAtIFQ!5e0!3m2!1sen!2s!4v1698652800000!5m2!1sen!2s"
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google map location of CÔNG TY TNHH MTV MÈO FOOD"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
