import React, { useState } from 'react';
import { ArrowLeft, FileText } from 'lucide-react';
import CustomButton from '../../components/common/CustomButton/CustomButton';
import { useNavigate } from 'react-router-dom';

const TermsOfService = () => {
    const navite=useNavigate()
  const [cmsData] = useState({
    title: 'Terms of Service',
    lastUpdated: 'Nov 12, 2025',
    effectiveDate: 'January 6, 2025',
    content: `
      <div class="mb-12">
        <h2 class="text-3xl font-bold text-gray-to-white-900 mb-6 mt-8">Stream DFS Terms of Service</h2>
        
        <p class="text-base font-semibold text-gray-to-white-700 mb-6">Effective Date: January 6, 2025</p>
        
        <p class="text-base font-semibold text-gray-to-white-700 mb-3">Links to previous four versions:</p>
        
        <ul class="list-none pl-0 mb-8">
          <li class="mb-2"><a href="#" class="text-blue-600 hover:text-blue-800 hover:underline transition-colors break-all">http://www.Stream DFS.com/help-center/TOS-October-2024</a></li>
          <li class="mb-2"><a href="#" class="text-blue-600 hover:text-blue-800 hover:underline transition-colors break-all">http://www.Stream DFS.com/help-center/TOS-August-2024</a></li>
          <li class="mb-2"><a href="#" class="text-blue-600 hover:text-blue-800 hover:underline transition-colors break-all">http://www.Stream DFS.com/help-center/TOS-May-2024</a></li>
          <li class="mb-2"><a href="#" class="text-blue-600 hover:text-blue-800 hover:underline transition-colors break-all">http://www.Stream DFS.com/help-center/TOS-2023</a></li>
        </ul>
        
        <div class="bg-yellow-100 border-l-4 border-yellow-500 p-5 mb-8 rounded">
          <p class="text-gray-800"><strong class="text-yellow-900 font-bold">IMPORTANT NOTICE:</strong> PLEASE READ THESE TERMS CAREFULLY, THEY CONTAIN A BINDING ARBITRATION PROVISION AND CLASS ACTION WAIVERS THAT AFFECT YOUR LEGAL RIGHTS AND REMEDIES AS DETAILED IN SECTION 23 TITLED "DISPUTE RESOLUTION, ARBITRATION AND CLASS ACTION WAIVER" AND SECTION 24 TITLED "NO COLLECTIVE RECOVERY".</p>
        </div>
        
        <div class="space-y-6">
          <p class="text-gray-to-white-700 leading-relaxed">Welcome to Stream DFS! Stream DFS is a fantasy sports platform that offers skill-based contests where you can put your skills and knowledge to the test for an opportunity to win pre-determined cash prizes (the "<strong class="font-semibold text-gray-900">Contest</strong>"). Each fantasy contest lineup consists of a roster of athletes or players that accumulate statistics on behalf of your team to help you win your Contest. There is a range of different Contest types and lineup sizes you can choose to play; different Contests and lineup sizes correspond to different predetermined payouts. Before using Stream DFS, please take some time to carefully read our Terms of Service below ("<strong class="font-semibold text-gray-900">Terms</strong>"). Our Member Code of Conduct ("<strong class="font-semibold text-gray-900">Code of Conduct</strong>") is attached as Exhibit A to these Terms, and our Privacy Policy ("<strong class="font-semibold text-gray-900">Privacy Policy</strong>") is located at <a href="https://www.Stream DFS.com/privacy-policy" class="text-blue-600 hover:text-blue-800 hover:underline break-all">https://www.Stream DFS.com/privacy-policy</a>; both of these documents are expressly incorporated into these Terms and you are agreeing to them by acknowledging your receipt and acceptance of the Terms and the other documents described in this paragraph.</p>
          
          <p class="text-gray-to-white-700 leading-relaxed">While some additional definitions are provided below, the following words are used throughout the Terms. When we say "Stream DFS," "we," "us," "our," and/or "Company," we mean SidePrize LLC d/b/a Stream DFS, a Georgia limited liability company, collectively with its parents, subsidiaries (including Performance Predictions LLC, a Georgia limited liability company), affiliates, agents, representatives, consultants, employees, officers, and directors. When we say "Site" we mean www.Stream DFS.com and any area available through that website or the App. When we say "App," we mean the Stream DFS mobile application. When we say "Services," we mean the fantasy sports services offered by Stream DFS, including any new features and applications, as well as the Site and App. When we say "User(s)" or "you," we mean you, the user agreeing to these Terms.</p>
        </div>
      </div>
      
      <div class="mb-12">
        <h2 class="text-3xl font-bold text-gray-to-white-900 mb-6 mt-8">1. Acceptance of Terms.</h2>
        
        <p class="text-gray-to-white-700 leading-relaxed mb-5">By downloading the App, using the Site, using the Services, creating an Account, or clicking the "agree" button on the Site or App's sign up page, you (a) acknowledge that you have read and understood the Terms; (b) represent that you are of legal age to enter into a binding agreement; (c) accept the Terms and agree that you are irrevocably, legally bound by them; (d) agree to be irrevocably bound by The Stream DFS Privacy Policy, Stream DFS Full Rules, individual Contest rules, the Stream DFS Member Code of Conduct, and all other operating rules, game rules, policies, and procedures that may be published on the Site by Stream DFS, which are expressly incorporated herein by reference; (e) agree, subject to opting out, to resolve all disputes in accordance with Section 23 of the Terms through binding arbitration (as described in that Section 23), except as that Section 23 allows for some claims to be resolved through small claims court or are excepted from arbitration; and (f) agree to the limitation of Stream DFS' liability in accordance with Section 22, and a limitation on your time to raise disputes against Stream DFS in accordance with Sections 23 and 28. If you do not agree to these requirements, do not use the Services, deactivate your Account, and delete the App from your devices.</p>
        
        <p class="text-gray-to-white-700 leading-relaxed mb-5">In addition, some Services may be subject to additional terms and conditions adopted by Stream DFS. Your use of those Services means you agree to be subject to those additional terms and conditions, which are herein incorporated into these Terms by reference.</p>
      </div>
      
      <div class="mb-12">
        <h2 class="text-3xl font-bold text-gray-to-white-900 mb-6 mt-8">2. Modification to Terms and Code of Conduct.</h2>
        
        <p class="text-gray-to-white-700 leading-relaxed mb-5">We reserve the right to modify or update these Terms, the Code of Conduct, and other policies at any time. When we make changes, we will update the "Last Updated" date at the top of these Terms. Your continued use of the Services after any modifications constitutes your acceptance of the updated Terms. We encourage you to review these Terms periodically for any changes.</p>
      </div>
    `
  });

  const handleGoBack = () => {
    navite('/')
  };


  return (
    
    <div className="min-h-screen bg-profile-pages">
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-8xl mx-auto">
        <CustomButton
          onClick={handleGoBack}
          className="flex flex-row !min-w-4 !min-h-4 items-center gap-2 text-gray-600 hover:text-blue-600 mb-6 transition-colors"
        >
          <ArrowLeft size={32} color='var(--color-secondary)' />
        </CustomButton>

        <div className="bg-card rounded-lg shadow-sm">
          <div className="border-b border-border p-6">
            <h1 className="text-3xl font-bold text-gray-to-white-900">
              {cmsData.title}
            </h1>
          </div>

          <div className="p-6">
              <div 
                className="prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: cmsData.content }}
              />
          </div>
        </div>
      </div>
    </div>
  </div>
  );
};

export default TermsOfService;