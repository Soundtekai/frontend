import React from 'react';
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";

export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen bg-[#020202]">
            <Header />
            <div className="text-gray-300 py-32 font-sans">
                <div className="container mx-auto px-6 max-w-4xl">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Privacy Policy</h1>
                    <p className="text-sm text-gray-500 mb-12">Last updated: February 12, 2026</p>

                    <div className="space-y-12">

                        <section>
                            <p className="leading-relaxed mb-6">
                                This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.
                            </p>
                            <p className="leading-relaxed mb-6">
                                We use Your Personal Data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-white mb-6 border-b border-white/10 pb-4">Interpretation and Definitions</h2>

                            <div className="mb-8">
                                <h3 className="text-xl font-medium text-white mb-4">Interpretation</h3>
                                <p className="leading-relaxed text-gray-400">
                                    The words whose initial letters are capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-medium text-white mb-4">Definitions</h3>
                                <p className="mb-4 text-gray-400">For the purposes of this Privacy Policy:</p>
                                <ul className="list-disc pl-6 space-y-4 text-gray-400 marker:text-[#00c6ff]">
                                    <li>
                                        <strong className="text-white">Account</strong> means a unique account created for You to access our Service or parts of our Service.
                                    </li>
                                    <li>
                                        <strong className="text-white">Affiliate</strong> means an entity that controls, is controlled by, or is under common control with a party, where "control" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.
                                    </li>
                                    <li>
                                        <strong className="text-white">Company</strong> (referred to as either "the Company", "We", "Us" or "Our" in this Privacy Policy) refers to SoundTekAI.
                                    </li>
                                    <li>
                                        <strong className="text-white">Cookies</strong> are small files that are placed on Your computer, mobile device or any other device by a website, containing the details of Your browsing history on that website among its many uses.
                                    </li>
                                    <li>
                                        <strong className="text-white">Country</strong> refers to: California, United States.
                                    </li>
                                    <li>
                                        <strong className="text-white">Device</strong> means any device that can access the Service such as a computer, a cell phone or a digital tablet.
                                    </li>
                                    <li>
                                        <strong className="text-white">Personal Data</strong> are any information that relates to an identified or identifiable individual.
                                    </li>
                                    <li>
                                        <strong className="text-white">Service</strong> refers to the Website.
                                    </li>
                                    <li>
                                        <strong className="text-white">Service Provider</strong> means any natural or legal person who processes the data on behalf of the Company. It refers to third-party companies or individuals employed by the Company to facilitate the Service, to provide the Service on behalf of the Company, to perform services related to the Service or to assist the Company in analyzing how the Service is used.
                                    </li>
                                    <li>
                                        <strong className="text-white">Usage Data</strong> refers to data collected automatically, either generated by the use of the Service or from the Service infrastructure itself (for example, the duration of a page visit).
                                    </li>
                                    <li>
                                        <strong className="text-white">Website</strong> refers to SoundTekAI, accessible from <a href="http://soundtekai.com" target="_blank" rel="noopener noreferrer" className="text-[#00c6ff] hover:underline">http://soundtekai.com</a>.
                                    </li>
                                    <li>
                                        <strong className="text-white">You</strong> means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.
                                    </li>
                                </ul>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-white mb-6 border-b border-white/10 pb-4">Collecting and Using Your Personal Data</h2>

                            <div className="mb-8">
                                <h3 className="text-xl font-medium text-white mb-4">Types of Data Collected</h3>

                                <h4 className="text-lg font-medium text-white mt-6 mb-2">Personal Data</h4>
                                <p className="leading-relaxed mb-4 text-gray-400">
                                    While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include, but is not limited to:
                                </p>
                                <ul className="list-disc pl-6 mb-6 text-gray-400 marker:text-[#00c6ff]">
                                    <li>Email address</li>
                                    <li>First name and last name</li>
                                    <li>Phone number</li>
                                    <li>Usage Data</li>
                                </ul>

                                <h4 className="text-lg font-medium text-white mt-6 mb-2">Usage Data</h4>
                                <p className="leading-relaxed mb-4 text-gray-400">
                                    Usage Data is collected automatically when using the Service.
                                </p>
                                <p className="leading-relaxed mb-4 text-gray-400">
                                    Usage Data may include information such as Your Device's Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that You visit, the time and date of Your visit, the time spent on those pages, unique device identifiers and other diagnostic data.
                                </p>

                                <h4 className="text-lg font-medium text-white mt-6 mb-2">Tracking Technologies and Cookies</h4>
                                <p className="leading-relaxed mb-4 text-gray-400">
                                    We use Cookies and similar tracking technologies to track the activity on Our Service and store certain information. Tracking technologies We use include beacons, tags, and scripts to collect and track information and to improve and analyze Our Service.
                                </p>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-white mb-6 border-b border-white/10 pb-4">Use of Your Personal Data</h2>
                            <p className="mb-4 text-gray-400">The Company may use Personal Data for the following purposes:</p>
                            <ul className="list-disc pl-6 space-y-4 text-gray-400 marker:text-[#00c6ff]">
                                <li>
                                    <strong className="text-white">To provide and maintain our Service</strong>, including to monitor the usage of our Service.
                                </li>
                                <li>
                                    <strong className="text-white">To manage Your Account:</strong> to manage Your registration as a user of the Service.
                                </li>
                                <li>
                                    <strong className="text-white">For the performance of a contract:</strong> the development, compliance and undertaking of the purchase contract for the products, items or services You have purchased.
                                </li>
                                <li>
                                    <strong className="text-white">To contact You:</strong> To contact You by email, telephone calls, SMS, or other equivalent forms of electronic communication.
                                </li>
                                <li>
                                    <strong className="text-white">To provide You with news</strong>, special offers, and general information about other goods, services and events.
                                </li>
                                <li>
                                    <strong className="text-white">To manage Your requests:</strong> To attend and manage Your requests to Us.
                                </li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-white mb-6 border-b border-white/10 pb-4">Retention of Your Personal Data</h2>
                            <p className="leading-relaxed mb-4 text-gray-400">
                                The Company will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use Your Personal Data to the extent necessary to comply with our legal obligations, resolve disputes, and enforce our legal agreements and policies.
                            </p>
                            <p className="leading-relaxed mb-4 text-gray-400">
                                Usage Data is generally retained for a shorter period of time, except when this data is used to strengthen the security or to improve the functionality of Our Service, or We are legally obligated to retain this data for longer time periods.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-white mb-6 border-b border-white/10 pb-4">Transfer of Your Personal Data</h2>
                            <p className="leading-relaxed mb-4 text-gray-400">
                                Your information, including Personal Data, is processed at the Company's operating offices and in any other places where the parties involved in the processing are located. It means that this information may be transferred to — and maintained on — computers located outside of Your state, province, country or other governmental jurisdiction where the data protection laws may differ from those from Your jurisdiction.
                            </p>
                            <p className="leading-relaxed mb-4 text-gray-400">
                                Your consent to this Privacy Policy followed by Your submission of such information represents Your agreement to that transfer.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-white mb-6 border-b border-white/10 pb-4">Delete Your Personal Data</h2>
                            <p className="leading-relaxed mb-4 text-gray-400">
                                You have the right to delete or request that We assist in deleting the Personal Data that We have collected about You.
                            </p>
                            <p className="leading-relaxed mb-4 text-gray-400">
                                Our Service may give You the ability to delete certain information about You from within the Service.
                            </p>
                            <p className="leading-relaxed mb-4 text-gray-400">
                                You may also contact Us to request access to, correct, or delete any Personal Data that You have provided to Us.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-white mb-6 border-b border-white/10 pb-4">Disclosure of Your Personal Data</h2>
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-medium text-white mb-2">Business Transactions</h3>
                                    <p className="leading-relaxed text-gray-400">
                                        If the Company is involved in a merger, acquisition or asset sale, Your Personal Data may be transferred. We will provide notice before Your Personal Data is transferred and becomes subject to a different Privacy Policy.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-lg font-medium text-white mb-2">Law enforcement</h3>
                                    <p className="leading-relaxed text-gray-400">
                                        Under certain circumstances, the Company may be required to disclose Your Personal Data if required to do so by law or in response to valid requests by public authorities (e.g. a court or a government agency).
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-lg font-medium text-white mb-2">Other legal requirements</h3>
                                    <p className="leading-relaxed text-gray-400">
                                        The Company may disclose Your Personal Data in the good faith belief that such action is necessary to:
                                    </p>
                                    <ul className="list-disc pl-6 mt-2 space-y-2 text-gray-400 marker:text-[#00c6ff]">
                                        <li>Comply with a legal obligation</li>
                                        <li>Protect and defend the rights or property of the Company</li>
                                        <li>Prevent or investigate possible wrongdoing in connection with the Service</li>
                                        <li>Protect the personal safety of Users of the Service or the public</li>
                                        <li>Protect against legal liability</li>
                                    </ul>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-white mb-6 border-b border-white/10 pb-4">Security of Your Personal Data</h2>
                            <p className="leading-relaxed text-gray-400">
                                The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While We strive to use commercially reasonable means to protect Your Personal Data, We cannot guarantee its absolute security.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-white mb-6 border-b border-white/10 pb-4">Children's Privacy</h2>
                            <p className="leading-relaxed text-gray-400 mb-4">
                                Our Service does not address anyone under the age of 16. We do not knowingly collect personally identifiable information from anyone under the age of 16. If You are a parent or guardian and You are aware that Your child has provided Us with Personal Data, please contact Us.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-white mb-6 border-b border-white/10 pb-4">Links to Other Websites</h2>
                            <p className="leading-relaxed text-gray-400">
                                Our Service may contain links to other websites that are not operated by Us. If You click on a third party link, You will be directed to that third party's site. We strongly advise You to review the Privacy Policy of every site You visit.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-white mb-6 border-b border-white/10 pb-4">Changes to this Privacy Policy</h2>
                            <p className="leading-relaxed text-gray-400 mb-4">
                                We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page.
                            </p>
                            <p className="leading-relaxed text-gray-400">
                                You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-white mb-6 border-b border-white/10 pb-4">Contact Us</h2>
                            <p className="leading-relaxed text-gray-400 mb-4">
                                If you have any questions about this Privacy Policy, You can contact us:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-gray-400 marker:text-[#00c6ff]">
                                <li>By email: assist@soundtekai.com</li>
                                <li>By phone: +1 415-552-2523</li>
                            </ul>
                        </section>

                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}
