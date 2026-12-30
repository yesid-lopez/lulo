'use client';

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function DerDieDasPrivacy() {
  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col">
      <Navigation />
      
      <div className="flex-grow px-6 py-12 md:px-12 lg:px-24">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 sora-text text-center">
              Privacy Policy for Artikel: Der, Die, Das
            </h1>
            <p className="text-lg text-gray-600 sora-light text-center italic">
              Last updated: 30.12.2026
            </p>
          </div>

          {/* Privacy Policy Content */}
          <div className="space-y-8 text-gray-800">
            
            {/* Introduction */}
            <section>
              <p className="mb-4 sora-light leading-relaxed">
                Thank you for using <strong>Artikel: Der, Die, Das</strong>. This policy covers the iOS and Android versions of the app. This policy explains what information we collect, how we use it, and your rights regarding your data.
              </p>
            </section>

            <hr className="border-gray-300 my-8" />

            {/* Information We Collect */}
            <section>
              <h2 className="text-2xl font-semibold mb-4 sora-text">1. Information We Collect</h2>
              <p className="mb-4 sora-light leading-relaxed">
                The app is designed to help you learn German articles in a simple and structured way. To provide this experience, <strong>we do not require you to create an account</strong> and we do not collect personal information such as your name, email address, or phone number.
              </p>
              <p className="mb-4 sora-light leading-relaxed">
                However, the services we use for ads, purchases and text recognition may collect the following information:
              </p>
              <ul className="list-disc list-inside mb-4 sora-light space-y-1 ml-4">
                <li><strong>Device identifiers</strong>: such as an app installation ID or, where available, an advertising ID.</li>
                <li><strong>Approximate location</strong>: estimated from your IP address.</li>
                <li><strong>Usage and advertising data</strong>: such as app launches, and the ads you see or tap.</li>
                <li><strong>Crash, performance and diagnostic data</strong></li>
                <li><strong>Purchase history</strong>: whether you have a Pro subscription.</li>
              </ul>
            </section>

            <hr className="border-gray-300 my-8" />

            {/* How We Use Information */}
            <section>
              <h2 className="text-2xl font-semibold mb-4 sora-text">2. How We Use Information</h2>
              <p className="mb-4 sora-light leading-relaxed">
                This information is used to:
              </p>
              <ul className="list-disc list-inside mb-4 sora-light space-y-1 ml-4">
                <li>Show ads in the free version, and measure how they perform</li>
                <li>Prevent fraud, and find and fix technical issues</li>
                <li>Unlock Pro and restore your purchases</li>
              </ul>
              <p className="mb-4 sora-light leading-relaxed">
                The free version shows ads from Google AdMob. To do this, Google and its advertising partners receive the device, location, usage and diagnostic data listed above, and may use it to personalize ads where you allow it. Pro has no ads.
              </p>
            </section>

            <hr className="border-gray-300 my-8" />

            {/* Third-Party Services */}
            <section>
              <h2 className="text-2xl font-semibold mb-4 sora-text">3. Third-Party Services</h2>
              <p className="mb-4 sora-light leading-relaxed">
                The app uses these services:
              </p>
              <ul className="list-disc list-inside mb-4 sora-light space-y-1 ml-4">
                <li><strong>Google AdMob</strong>: ads and measurement. On Android, Google’s User Messaging Platform manages ad consent where required. See <a href="https://policies.google.com/technologies/partner-sites" className="underline" target="_blank" rel="noopener noreferrer">how Google uses data from apps</a> and the <a href="https://policies.google.com/privacy" className="underline" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.</li>
                <li><strong>Google Play</strong> (Android): processes payments and manages subscriptions under the Google Privacy Policy linked above.</li>
                <li><strong>Google ML Kit</strong> (Android): scans documents and recognizes text on your device. Google receives usage and performance metrics, not the images or recognized text, through these APIs. See the <a href="https://developers.google.com/ml-kit/terms" className="underline" target="_blank" rel="noopener noreferrer">ML Kit Terms</a>.</li>
                <li><strong>RevenueCat</strong>: uses an app user ID and purchase records to verify subscriptions and restore Pro access. See the <a href="https://www.revenuecat.com/privacy" className="underline" target="_blank" rel="noopener noreferrer">RevenueCat Privacy Policy</a>.</li>
                <li><strong>Apple</strong> (iOS): payments, and app statistics if you share them with developers in your device settings. See the <a href="https://www.apple.com/legal/privacy/" className="underline" target="_blank" rel="noopener noreferrer">Apple Privacy Policy</a>.</li>
              </ul>
              <p className="mb-4 sora-light leading-relaxed">
                These services handle data as described in their own privacy policies.
              </p>
            </section>

            <hr className="border-gray-300 my-8" />

            {/* Data Storage & Security */}
            <section>
              <h2 className="text-2xl font-semibold mb-4 sora-text">4. Data Storage & Security</h2>
              <p className="mb-4 sora-light leading-relaxed">
                Your favorites, lists, added words and learning progress are stored on your device. Text and photos you import are read on your device and are not sent to us. The data used for ads and purchases is handled by the services in section 3.
              </p>
            </section>

            <hr className="border-gray-300 my-8" />

            {/* Data Retention */}
            <section>
              <h2 className="text-2xl font-semibold mb-4 sora-text">5. Data Retention</h2>
              <ul className="list-disc list-inside mb-4 sora-light space-y-1 ml-4">
                <li>We do not keep your favorites, lists or learning progress on our servers.</li>
                <li>Uninstalling the app removes its local data. Depending on your Android settings, device backups may retain and restore app data. You can manage backups in your device settings.</li>
                <li>Google, RevenueCat and Apple keep the data they receive for as long as their own policies say.</li>
              </ul>
            </section>

            <hr className="border-gray-300 my-8" />

            {/* International Users */}
            <section>
              <h2 className="text-2xl font-semibold mb-4 sora-text">6. International Users</h2>
              <p className="mb-4 sora-light leading-relaxed">
                Google, RevenueCat and Apple may process data outside your country, including in the United States. Where the law requires it, such as in the European Economic Area, the UK and Switzerland, the app asks for your consent before showing ads.
              </p>
            </section>

            <hr className="border-gray-300 my-8" />

            {/* Children's Privacy */}
            <section>
              <h2 className="text-2xl font-semibold mb-4 sora-text">7. Children&apos;s Privacy</h2>
              <p className="mb-4 sora-light leading-relaxed">
                This app is suitable for learners of all ages. We do not knowingly collect personal information from children under the age of 13. If you believe your child has provided personal information, please contact us and we will delete it.
              </p>
            </section>

            <hr className="border-gray-300 my-8" />

            {/* Your Rights */}
            <section>
              <h2 className="text-2xl font-semibold mb-4 sora-text">8. Your Rights</h2>
              <p className="mb-4 sora-light leading-relaxed">
                Depending on your location, you may have the right to:
              </p>
              <ul className="list-disc list-inside mb-4 sora-light space-y-1 ml-4">
                <li>Access the data collected about you</li>
                <li>Request correction or deletion of your data</li>
                <li>Change your ad consent in the app, in Settings where this option is available</li>
              </ul>
            </section>

            <hr className="border-gray-300 my-8" />

            {/* Changes to This Policy */}
            <section>
              <h2 className="text-2xl font-semibold mb-4 sora-text">9. Changes to This Policy</h2>
              <p className="mb-4 sora-light leading-relaxed">
                We may update this Privacy Policy from time to time. Any changes will be posted within the app or on our official website. Please review this policy periodically for updates.
              </p>
            </section>

            <hr className="border-gray-300 my-8" />

            {/* Contact Us */}
            <section>
              <h2 className="text-2xl font-semibold mb-4 sora-text">10. Contact Us</h2>
              <p className="mb-4 sora-light leading-relaxed">
                If you have questions or concerns about this Privacy Policy, contact us at:
              </p>
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <p className="sora-light mb-2"><strong>Email:</strong> saradrada@luloai.com, yesidlopez@luloai.com</p>
                <p className="sora-light"><strong>Developers:</strong> Sara Ortiz Drada, Yesid López</p>
              </div>
            </section>

          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
