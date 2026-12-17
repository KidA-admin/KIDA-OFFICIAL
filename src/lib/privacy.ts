/*
 * 개인정보처리방침 본문 (KR 은 시안 원문 기준, EN 은 번역본).
 * 정적인 우리 콘텐츠라 HTML 문자열로 두고 dangerouslySetInnerHTML 로 넣는다.
 */
export const PRIVACY_HTML = `
<p>키드에이 주식회사(이하 '회사')는 「개인정보 보호법」 제30조에 따라 정보주체의 개인정보를 보호하고 이와 관련한 고충을 신속하고 원활하게 처리할 수 있도록 다음과 같이 개인정보 처리방침을 수립·공개합니다.</p>
<p>이 개인정보 처리방침은 2026년 12월 17일부터 적용됩니다.</p>
<h3>제1조 (개인정보의 처리 목적)</h3>
<p>회사는 다음의 목적을 위하여 개인정보를 처리합니다. 처리하는 개인정보는 다음의 목적 이외의 용도로는 이용되지 않으며, 이용 목적이 변경되는 경우에는 「개인정보 보호법」 제18조에 따라 별도의 동의를 받는 등 필요한 조치를 이행합니다.</p>
<ol><li>문의 접수 및 처리: 홈페이지 '문의하기'로 접수된 문의 내용 확인, 답변 및 처리 결과 안내</li><li>홈페이지 운영 및 보안: 접속 기록을 이용한 부정 이용 방지 및 홈페이지의 안정적인 운영</li></ol>
<h3>제2조 (처리하는 개인정보의 항목 및 보유 기간)</h3>
<p>회사는 문의 응대에 필요한 최소한의 개인정보만 처리하며, 보유 기간이 지나면 제3조에 따라 파기합니다.</p>
<table><thead><tr><th>구분</th><th>처리 항목</th><th>보유 기간</th></tr></thead><tbody>
<tr><td>문의하기 (필수)</td><td>이름, 회사/브랜드명, 이메일 주소, 연락처(전화번호), 관심 영역, 문의 내용</td><td>문의 처리 완료 후 1년</td></tr>
<tr><td>홈페이지 이용 시 자동 생성</td><td>접속 IP 주소, 접속 일시, 브라우저 정보</td><td>수집일로부터 3개월</td></tr>
</tbody></table>
<p>다만, 관계 법령에 따라 보존할 필요가 있는 경우에는 해당 법령에서 정한 기간 동안 보관합니다. 회사는 만 14세 미만 아동의 개인정보를 수집하지 않습니다.</p>
<h3>제3조 (개인정보의 파기 절차 및 방법)</h3>
<p>회사는 보유 기간이 지나거나 처리 목적을 달성하여 개인정보가 필요 없게 되었을 때에는 지체 없이 해당 개인정보를 파기합니다.</p>
<ol><li>파기 절차: 파기 사유가 생긴 개인정보를 선정하고, 개인정보 보호책임자의 확인을 거쳐 파기합니다.</li><li>파기 방법: 전자 파일 형태의 정보는 복구할 수 없는 방법으로 영구 삭제하고, 종이에 출력된 정보는 분쇄하거나 소각합니다.</li><li>다른 법령에 따라 보존해야 하는 경우: 해당 개인정보를 다른 개인정보와 분리하여 저장·관리합니다.</li></ol>
<h3>제4조 (개인정보의 제3자 제공)</h3>
<p>회사는 정보주체의 개인정보를 제3자에게 제공하지 않습니다. 다만, 정보주체가 별도로 동의한 경우나 법률에 특별한 규정이 있는 경우 등 「개인정보 보호법」 제17조 및 제18조에 해당하는 경우에만 제공합니다.</p>
<h3>제5조 (개인정보 처리업무의 위탁)</h3>
<p>회사는 원활한 문의 처리와 홈페이지 운영을 위하여 다음과 같이 개인정보 처리업무를 위탁하고 있습니다.</p>
<table><thead><tr><th>수탁자</th><th>위탁 업무</th></tr></thead><tbody>
<tr><td>Vercel Inc.</td><td>홈페이지 서버 운영 및 접속 기록 보관</td></tr>
<tr><td>Resend, Inc.</td><td>문의 내용 수신 및 전달(이메일 발송)</td></tr>
</tbody></table>
<p>회사는 위탁 계약 시 「개인정보 보호법」 제26조에 따라 위탁업무 수행 목적 외 개인정보 처리 금지, 안전성 확보 조치, 재위탁 제한, 수탁자에 대한 관리·감독, 손해배상 등 책임에 관한 사항을 계약서 등 문서에 명시하고, 수탁자가 개인정보를 안전하게 처리하는지 감독합니다. 위탁 업무의 내용이나 수탁자가 바뀌면 이 개인정보 처리방침을 통하여 지체 없이 공개합니다.</p>
<h3>제6조 (개인정보의 국외 이전)</h3>
<p>회사는 제5조의 위탁 업무를 위하여 다음과 같이 개인정보를 국외로 이전하고 있습니다.</p>
<table><thead><tr><th>항목</th><th>Vercel Inc.</th><th>Resend, Inc.</th></tr></thead><tbody>
<tr><td>연락처</td><td>privacy@vercel.com</td><td><a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener">resend.com/legal/privacy-policy</a></td></tr>
<tr><td>이전되는 국가</td><td>미국</td><td>미국</td></tr>
<tr><td>이전 시기 및 방법</td><td>홈페이지 접속 시 네트워크를 통하여 전송</td><td>문의 제출 시 네트워크를 통하여 전송</td></tr>
<tr><td>이전되는 항목</td><td>접속 IP 주소, 접속 일시, 브라우저 정보</td><td>이름, 회사/브랜드명, 이메일 주소, 연락처, 관심 영역, 문의 내용</td></tr>
<tr><td>이전 목적</td><td>홈페이지 서버 운영(호스팅)</td><td>문의 메일 발송</td></tr>
<tr><td>보유 기간</td><td>수집일로부터 3개월 또는 위탁 계약 종료 시까지</td><td>발송일로부터 30일 또는 위탁 계약 종료 시까지</td></tr>
<tr><td>이전 근거</td><td colspan="2">「개인정보 보호법」 제28조의8 제1항 제3호 가목 (국외 처리위탁·보관 사항을 개인정보 처리방침에 공개)</td></tr>
</tbody></table>
<p>정보주체는 국외 이전을 거부할 수 있습니다. 거부를 원하시면 제10조의 개인정보 보호책임자에게 이메일로 요청해 주시기 바랍니다. 다만, 홈페이지가 해외 서버에서 운영되므로 이전을 거부하시면 홈페이지를 이용하실 수 없으며, 이 경우 전화(070-5222-2335)로 문의하실 수 있습니다.</p>
<h3>제7조 (정보주체와 법정대리인의 권리·의무 및 행사방법)</h3>
<ol><li>정보주체는 회사에 대하여 언제든지 개인정보 열람, 정정·삭제, 처리정지 및 동의 철회를 요구할 수 있습니다.</li><li>권리 행사는 서면이나 이메일(admin@kid-a.co.kr) 등으로 하실 수 있으며, 회사는 이에 대하여 지체 없이 조치하겠습니다.</li><li>권리 행사는 정보주체의 법정대리인이나 위임을 받은 자 등 대리인을 통하여 하실 수도 있습니다. 이 경우 위임장을 제출하셔야 합니다.</li><li>개인정보 열람 및 처리정지 요구는 「개인정보 보호법」 제35조 제4항 및 제37조 제2항에 따라 제한될 수 있습니다.</li><li>개인정보의 정정 및 삭제 요구는 다른 법령에서 그 개인정보가 수집 대상으로 명시되어 있는 경우에는 그 삭제를 요구할 수 없습니다.</li><li>회사는 권리 행사를 요구한 자가 본인이거나 정당한 대리인인지를 확인합니다.</li></ol>
<h3>제8조 (개인정보의 안전성 확보 조치)</h3>
<p>회사는 개인정보의 안전성 확보를 위하여 다음과 같은 조치를 하고 있습니다.</p>
<ol><li>관리적 조치: 내부관리계획 수립·시행, 개인정보를 취급하는 직원의 최소화 및 교육</li><li>기술적 조치: 개인정보에 대한 접근 권한 관리, 접근 통제, 홈페이지 전송 구간 암호화(HTTPS)</li><li>물리적 조치: 개인정보가 담긴 자료와 장비를 보관하는 장소의 출입 통제</li></ol>
<h3>제9조 (개인정보 자동 수집 장치의 설치·운영 및 거부에 관한 사항)</h3>
<ol><li>회사는 이용자가 선택한 화면 언어(한국어/영어)를 기억하기 위하여 '쿠키(cookie)'를 사용합니다. 이 쿠키에는 언어 설정값만 저장되며, 이용자를 식별하거나 방문 기록을 분석하는 데 사용하지 않습니다.</li><li>회사는 방문 통계 분석이나 광고를 위한 쿠키 및 외부 분석 도구를 사용하지 않습니다.</li><li>이용자는 웹 브라우저 설정에서 쿠키 저장을 차단하거나 저장된 쿠키를 삭제할 수 있습니다. 이 경우 언어 설정이 유지되지 않을 수 있으나 홈페이지 이용에는 제한이 없습니다.</li></ol>
<h3>제10조 (개인정보 보호책임자)</h3>
<p>회사는 개인정보 처리에 관한 업무를 총괄하여 책임지고, 개인정보 처리와 관련한 정보주체의 불만 처리 및 피해 구제 등을 위하여 아래와 같이 개인정보 보호책임자를 지정하고 있습니다. 개인정보 열람 등의 청구도 아래로 하실 수 있습니다.</p>
<table><tbody><tr><th>성명</th><td>길평준</td></tr><tr><th>직책</th><td>이사</td></tr><tr><th>전화</th><td>070-5222-2335</td></tr><tr><th>이메일</th><td>admin@kid-a.co.kr</td></tr></tbody></table>
<p>정보주체께서 하신 문의에 대하여 회사는 지체 없이 답변 및 처리하겠습니다.</p>
<h3>제11조 (정보주체의 권익침해에 대한 구제방법)</h3>
<p>정보주체는 개인정보 침해로 인한 구제를 받기 위하여 아래 기관에 분쟁 해결이나 상담 등을 신청할 수 있습니다.</p>
<table><thead><tr><th>기관</th><th>전화</th><th>홈페이지</th></tr></thead><tbody>
<tr><td>개인정보분쟁조정위원회</td><td>(국번 없이) 1833-6972</td><td><a href="https://www.kopico.go.kr" target="_blank" rel="noopener">www.kopico.go.kr</a></td></tr>
<tr><td>개인정보침해신고센터</td><td>(국번 없이) 118</td><td><a href="https://privacy.kisa.or.kr" target="_blank" rel="noopener">privacy.kisa.or.kr</a></td></tr>
<tr><td>대검찰청</td><td>(국번 없이) 1301</td><td><a href="https://www.spo.go.kr" target="_blank" rel="noopener">www.spo.go.kr</a></td></tr>
<tr><td>경찰청</td><td>(국번 없이) 182</td><td><a href="https://ecrm.police.go.kr" target="_blank" rel="noopener">ecrm.police.go.kr</a></td></tr>
</tbody></table>
<h3>제12조 (개인정보 처리방침의 변경)</h3>
<ol><li>이 개인정보 처리방침은 2026년 12월 17일부터 적용됩니다.</li><li>이 개인정보 처리방침의 내용이 추가·삭제되거나 수정되는 경우, 회사는 변경 사항을 시행 7일 전부터 홈페이지를 통하여 공지합니다.</li></ol>
`;

/* 영문 번역본. 법적 효력은 국문본이 우선한다(본문 마지막 조항 참고). */
export const PRIVACY_HTML_EN = `
<p>KID A Co., Ltd. (the "Company") establishes and discloses this Privacy Policy in accordance with Article 30 of the Personal Information Protection Act of Korea (the "PIPA") to protect the personal information of data subjects and to handle related complaints promptly and smoothly.</p>
<p>This Privacy Policy is effective as of December 17, 2026.</p>
<h3>Article 1 (Purposes of Processing)</h3>
<p>The Company processes personal information for the following purposes only. Personal information will not be used for any other purpose, and if the purpose changes, the Company will take the necessary measures, such as obtaining separate consent under Article 18 of the PIPA.</p>
<ol><li>Handling inquiries: reviewing and responding to inquiries submitted through the "Contact" page and notifying the results</li><li>Website operation and security: preventing misuse using access logs and operating the website reliably</li></ol>
<h3>Article 2 (Items Processed and Retention Period)</h3>
<p>The Company processes only the minimum personal information needed to respond to inquiries and destroys it in accordance with Article 3 once the retention period ends.</p>
<table><thead><tr><th>Category</th><th>Items</th><th>Retention period</th></tr></thead><tbody>
<tr><td>Contact form (required)</td><td>Name, company/brand name, email address, phone number, area of interest, inquiry details</td><td>1 year after the inquiry is resolved</td></tr>
<tr><td>Generated automatically when using the website</td><td>IP address, access date and time, browser information</td><td>3 months from collection</td></tr>
</tbody></table>
<p>Where retention is required by applicable law, the information is kept for the period specified by that law. The Company does not collect personal information from children under 14.</p>
<h3>Article 3 (Destruction Procedure and Method)</h3>
<p>When the retention period expires or the purpose of processing has been achieved, the Company destroys the personal information without delay.</p>
<ol><li>Procedure: personal information subject to destruction is identified and destroyed after review by the Chief Privacy Officer.</li><li>Method: electronic files are permanently deleted in a way that cannot be recovered; printed records are shredded or incinerated.</li><li>Where retention is required by other laws, the information is stored and managed separately from other personal information.</li></ol>
<h3>Article 4 (Provision to Third Parties)</h3>
<p>The Company does not provide personal information to third parties, except where the data subject has given separate consent or where permitted under Articles 17 and 18 of the PIPA, such as when required by law.</p>
<h3>Article 5 (Outsourcing of Processing)</h3>
<p>To handle inquiries smoothly and operate the website, the Company outsources the processing of personal information as follows.</p>
<table><thead><tr><th>Processor</th><th>Outsourced task</th></tr></thead><tbody>
<tr><td>Vercel Inc.</td><td>Website hosting and storage of access logs</td></tr>
<tr><td>Resend, Inc.</td><td>Receiving and delivering inquiries (email delivery)</td></tr>
</tbody></table>
<p>In accordance with Article 26 of the PIPA, the Company specifies in its outsourcing contracts the prohibition of processing beyond the outsourced purpose, security measures, restrictions on sub-outsourcing, management and supervision of the processor, and liability for damages, and supervises whether processors handle personal information safely. Any change to the outsourced tasks or processors will be disclosed without delay through this Privacy Policy.</p>
<h3>Article 6 (Transfer of Personal Information Overseas)</h3>
<p>For the tasks outsourced under Article 5, the Company transfers personal information overseas as follows.</p>
<table><thead><tr><th>Item</th><th>Vercel Inc.</th><th>Resend, Inc.</th></tr></thead><tbody>
<tr><td>Contact</td><td>privacy@vercel.com</td><td><a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener">resend.com/legal/privacy-policy</a></td></tr>
<tr><td>Destination country</td><td>United States</td><td>United States</td></tr>
<tr><td>Timing and method</td><td>Transmitted over the network when the website is accessed</td><td>Transmitted over the network when an inquiry is submitted</td></tr>
<tr><td>Items transferred</td><td>IP address, access date and time, browser information</td><td>Name, company/brand name, email address, phone number, area of interest, inquiry details</td></tr>
<tr><td>Purpose</td><td>Website hosting</td><td>Delivering inquiry emails</td></tr>
<tr><td>Retention period</td><td>3 months from collection or until the contract ends</td><td>30 days from delivery or until the contract ends</td></tr>
<tr><td>Legal basis</td><td colspan="2">Article 28-8(1)(3)(a) of the PIPA (disclosure of overseas outsourcing and storage in the Privacy Policy)</td></tr>
</tbody></table>
<p>Data subjects may refuse the overseas transfer by emailing the Chief Privacy Officer listed in Article 10. However, because the website is operated on overseas servers, refusing the transfer means the website cannot be used; in that case, you may contact us by phone (+82-70-5222-2335).</p>
<h3>Article 7 (Rights of Data Subjects and Legal Representatives)</h3>
<ol><li>Data subjects may at any time request access to, correction or deletion of, or suspension of processing of their personal information, and may withdraw consent.</li><li>These rights may be exercised in writing or by email (admin@kid-a.co.kr), and the Company will act on them without delay.</li><li>These rights may also be exercised through a legal representative or an authorized agent, in which case a power of attorney must be submitted.</li><li>Requests for access or suspension of processing may be restricted under Article 35(4) and Article 37(2) of the PIPA.</li><li>Deletion cannot be requested where other laws specify the personal information as subject to collection.</li><li>The Company verifies that the person making the request is the data subject or a legitimate representative.</li></ol>
<h3>Article 8 (Security Measures)</h3>
<p>The Company takes the following measures to keep personal information secure.</p>
<ol><li>Administrative: establishing and implementing an internal management plan; minimizing and training staff who handle personal information</li><li>Technical: managing and controlling access rights to personal information; encrypting transmission on the website (HTTPS)</li><li>Physical: controlling access to places where records and equipment containing personal information are kept</li></ol>
<h3>Article 9 (Automatic Collection Tools and How to Refuse Them)</h3>
<ol><li>The Company uses a cookie to remember the display language (Korean/English) you select. This cookie stores only the language setting and is not used to identify you or analyze your visits.</li><li>The Company does not use cookies or third-party analytics tools for visit statistics or advertising.</li><li>You can block or delete cookies in your web browser settings. In that case your language setting may not be kept, but your use of the website is not restricted.</li></ol>
<h3>Article 10 (Chief Privacy Officer)</h3>
<p>The Company has designated the following Chief Privacy Officer, who is responsible for all matters related to the processing of personal information and for handling complaints and remedies of data subjects. Requests for access to personal information may also be made to the officer below.</p>
<table><tbody><tr><th>Name</th><td>Pyeongjun Gil</td></tr><tr><th>Title</th><td>Director</td></tr><tr><th>Phone</th><td>+82-70-5222-2335</td></tr><tr><th>Email</th><td>admin@kid-a.co.kr</td></tr></tbody></table>
<p>The Company will respond to and handle your inquiries without delay.</p>
<h3>Article 11 (Remedies for Infringement)</h3>
<p>Data subjects may apply to the following organizations for dispute resolution or consultation regarding infringement of personal information.</p>
<table><thead><tr><th>Organization</th><th>Phone (Korea)</th><th>Website</th></tr></thead><tbody>
<tr><td>Personal Information Dispute Mediation Committee</td><td>1833-6972</td><td><a href="https://www.kopico.go.kr" target="_blank" rel="noopener">www.kopico.go.kr</a></td></tr>
<tr><td>Personal Information Infringement Report Center</td><td>118</td><td><a href="https://privacy.kisa.or.kr" target="_blank" rel="noopener">privacy.kisa.or.kr</a></td></tr>
<tr><td>Supreme Prosecutors' Office</td><td>1301</td><td><a href="https://www.spo.go.kr" target="_blank" rel="noopener">www.spo.go.kr</a></td></tr>
<tr><td>Korean National Police Agency</td><td>182</td><td><a href="https://ecrm.police.go.kr" target="_blank" rel="noopener">ecrm.police.go.kr</a></td></tr>
</tbody></table>
<h3>Article 12 (Changes to This Privacy Policy)</h3>
<ol><li>This Privacy Policy is effective as of December 17, 2026.</li><li>If this Privacy Policy is added to, deleted, or modified, the Company will announce the changes on the website at least 7 days before they take effect.</li><li>This English version is provided for convenience. In case of any discrepancy, the Korean version prevails.</li></ol>
`;
