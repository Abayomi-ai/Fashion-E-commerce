import React from 'react';

const PrivacyPolicy = () => {
    return (
        <div className="bg-white min-h-screen">
            <div className="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-black tracking-tight text-gray-900 border-b-4 border-indigo-500 pb-4 mb-12">
                    PRIVACY POLICY
                </h1>

                <div className="space-y-12 text-gray-600 leading-relaxed">
                    <section>
                        <h2 className="text-xl font-black text-gray-900 uppercase tracking-widest mb-4">1. Introduction</h2>
                        <p>
                            At ABDIDO, we respect your privacy and are committed to protecting your personal data.
                            This privacy policy will inform you as to how we look after your personal data when you visit
                            our website and tell you about your privacy rights and how the law protects you.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-black text-gray-900 uppercase tracking-widest mb-4">2. The Data We Collect</h2>
                        <p>
                            Personal data, or personal information, means any information about an individual from which
                            that person can be identified. We may collect, use, store and transfer different kinds of
                            personal data about you which we have grouped together as follows:
                        </p>
                        <ul className="list-disc pl-6 mt-4 space-y-2">
                            <li><strong>Identity Data</strong> includes first name, last name, username or similar identifier.</li>
                            <li><strong>Contact Data</strong> includes billing address, delivery address, email address and telephone numbers.</li>
                            <li><strong>Financial Data</strong> includes bank account and payment card details.</li>
                            <li><strong>Transaction Data</strong> includes details about payments to and from you and other details of products you have purchased from us.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-black text-gray-900 uppercase tracking-widest mb-4">3. How Your Data Is Used</h2>
                        <p>
                            We will only use your personal data when the law allows us to. Most commonly, we will use your
                            personal data in the following circumstances:
                        </p>
                        <ul className="list-disc pl-6 mt-4 space-y-2">
                            <li>To register you as a new customer.</li>
                            <li>To process and deliver your order.</li>
                            <li>To manage our relationship with you.</li>
                            <li>To enable you to partake in a prize draw, competition or complete a survey.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-black text-gray-900 uppercase tracking-widest mb-4">4. Data Security</h2>
                        <p>
                            We have put in place appropriate security measures to prevent your personal data from being
                            accidentally lost, used or accessed in an unauthorised way, altered or disclosed. In addition,
                            we limit access to your personal data to those employees, agents, contractors and other third
                            parties who have a business need to know.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-black text-gray-900 uppercase tracking-widest mb-4">5. Contact Us</h2>
                        <p>
                            If you have any questions about this privacy policy or our privacy practices, please contact us:
                        </p>
                        <p className="mt-4 font-bold text-gray-900">
                            Email: Aladeabayomi07@gmail.com <br />
                            Phone: 09044060640 <br />
                            Address: 12 Imoru Street, Iwaya, Yaba, Lagos
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
