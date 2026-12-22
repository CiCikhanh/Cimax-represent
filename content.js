// All text lives here as [English, Vietnamese]
const UI={nav:[['home','Home','Trang chủ'],['what','What We Do','Lĩnh vực'],['work','Work','Dự án'],['studio','Studio','Về CiMax'],['insights','Insights','Góc nhìn']],
enq:['Private Enquiry','Liên hệ riêng'],eyebrow:['A private technology & venture studio','Studio công nghệ và phát triển dự án độc lập'],
h1:['We build what comes <em>next.</em>','Chúng tôi kiến tạo những điều thuộc về <em>tương lai.</em>'],
lead:['Technology, intelligence and creativity — turning ideas into meaningful products, platforms and global ventures.','Ứng dụng công nghệ, trí tuệ và sáng tạo để biến ý tưởng thành sản phẩm, nền tảng và những mô hình kinh doanh có giá trị.'],
cta:['Request a Private Conversation','Đề nghị trao đổi riêng'],explore:['Explore What We Do','Khám phá lĩnh vực'],more:['Explore','Tìm hiểu'],
beyond:['Beyond Technology','Hơn cả công nghệ'],beyondT:['CiMax brings technology, strategy and creativity together to create meaningful opportunities.','CiMax kết hợp công nghệ, chiến lược và sáng tạo để mở ra những cơ hội có ý nghĩa.'],
sel:['Selected Work','Dự án tiêu biểu'],idea:['Have an idea worth exploring?','Bạn có ý tưởng đáng để khám phá?'],start:['Start a Conversation','Bắt đầu trao đổi'],
do:['What we do','Chúng tôi làm gì'],apps:['Potential applications','Ứng dụng tiềm năng'],
sample:['Sample content based on a design mockup. Details and status are not yet confirmed.','Nội dung mẫu dựa trên bản thiết kế. Chi tiết và trạng thái chưa được xác nhận.'],
concept:['Concept','Ý tưởng'],all:['All','Tất cả'],related:['Related projects','Dự án liên quan'],
empty:['No articles published yet. Our first notes are still to come.','Chưa có bài viết nào được đăng. Những ghi chép đầu tiên sẽ sớm ra mắt.'],
studioH:['An independent vision. A world of possibilities.','Một tầm nhìn độc lập. Những khả năng không giới hạn.'],
contactH:['Some ideas deserve a private conversation.','Một số ý tưởng xứng đáng có một cuộc trao đổi riêng.'],
contactT:['We welcome thoughtful conversations, strategic collaborations, and opportunities worth exploring.','Chúng tôi chào đón những trao đổi nghiêm túc, hợp tác chiến lược và các cơ hội đáng khám phá.'],
fields:[['Full name','Họ và tên'],['Email','Email'],['Company / Organization (optional)','Công ty / Tổ chức (không bắt buộc)'],['Type of enquiry','Nội dung quan tâm'],['Tell us about your idea','Hãy kể về ý tưởng của bạn']],
types:[['Technology & Digital Products','Công nghệ & sản phẩm số'],['AI & Automation','AI & tự động hóa'],['Creative Technology','Công nghệ sáng tạo'],['Strategic Partnership','Hợp tác chiến lược'],['Investment / Venture','Đầu tư / Phát triển dự án'],['Other','Khác']],
send:['Send Private Enquiry','Gửi yêu cầu'],ok:['Your enquiry has been sent.','Yêu cầu của bạn đã được gửi.'],
off:['The form is not connected yet, so nothing was sent.','Biểu mẫu chưa được kết nối nên nội dung chưa được gửi.'],
fail:['Sending failed. Please try again.','Gửi không thành công. Vui lòng thử lại.'],tag:['Building what comes next.','Kiến tạo những điều tiếp theo.']};

// id, name, intro, capabilities, applications
const AREAS=[
['digital',['Digital Products & Platforms','Sản phẩm & nền tảng số'],['We transform ideas into digital products designed for real-world impact.','Biến ý tưởng thành những sản phẩm số có khả năng giải quyết vấn đề thực tế và phát triển bền vững.'],
['Web application development|Mobile application development|SaaS platforms|Product strategy and discovery|UI/UX design|Digital transformation','Phát triển ứng dụng web|Phát triển ứng dụng di động|Nền tảng SaaS|Chiến lược và khám phá sản phẩm|Thiết kế UI/UX|Chuyển đổi số'],['Internal work platforms, customer portals, mobile services.','Nền tảng làm việc nội bộ, cổng khách hàng, dịch vụ di động.']],
['ai',['AI & Intelligent Systems','AI & hệ thống thông minh'],['We design intelligent systems that make technology more useful, accessible, and effective.','Phát triển các hệ thống thông minh, ứng dụng AI và tự động hóa nhằm nâng cao hiệu quả hoạt động và tạo ra giá trị mới.'],
['AI-powered applications|AI agents and automation|Business process automation|Intelligent workflows|AI integration and consulting|Data-driven solutions','Ứng dụng AI|Tác nhân AI và tự động hóa|Tự động hóa quy trình|Luồng công việc thông minh|Tích hợp và tư vấn AI|Giải pháp dựa trên dữ liệu'],['Support assistants, document processing, operational reporting.','Trợ lý hỗ trợ, xử lý tài liệu, báo cáo vận hành.']],
['creative',['Creative Technology','Công nghệ sáng tạo'],['Where technology meets imagination.','Kết hợp công nghệ và sáng tạo để phát triển những trải nghiệm, nội dung và sản phẩm số khác biệt.'],
['AI-powered creative production|Digital media and storytelling|Interactive experiences|Creative applications|Experimental digital projects','Sản xuất sáng tạo với AI|Truyền thông số và kể chuyện|Trải nghiệm tương tác|Ứng dụng sáng tạo|Dự án số thử nghiệm'],['Brand films, music, interactive exhibitions.','Phim thương hiệu, âm nhạc, triển lãm tương tác.']],
['ventures',['Ventures & Investment','Phát triển dự án & đầu tư'],['We explore opportunities, develop ideas, and build ventures with long-term potential.','Tìm kiếm cơ hội, phát triển ý tưởng và xây dựng những mô hình kinh doanh có tiềm năng dài hạn.'],
['Venture development|Business model exploration|Strategic partnerships|Product incubation|Technology-driven business opportunities','Phát triển dự án kinh doanh|Nghiên cứu mô hình kinh doanh|Hợp tác chiến lược|Ươm tạo sản phẩm|Cơ hội kinh doanh từ công nghệ'],['New product lines, joint ventures, pilot projects.','Dòng sản phẩm mới, liên doanh, dự án thí điểm.']]];

// id/image, name, area, description, problem, approach, technology
const PROJECTS=[
['tht','THT Workspace','digital',['Enterprise collaboration platform.','Nền tảng cộng tác doanh nghiệp.'],['Teams need one view of work and progress.','Đội ngũ cần một nơi theo dõi công việc và tiến độ.'],['Map workflows, then prototype.','Khảo sát quy trình rồi dựng mẫu thử.'],['Web platform with a calm, clear interface.','Nền tảng web, giao diện rõ ràng.']],
['cicare','CiCare','ai',['AI health & wellbeing app.','Ứng dụng AI về sức khỏe và đời sống.'],['Making wellbeing support easier to reach.','Giúp việc chăm sóc sức khỏe dễ tiếp cận hơn.'],['Research needs, design carefully, test.','Nghiên cứu nhu cầu, thiết kế cẩn trọng, thử nghiệm.'],['Mobile app with assistive AI.','Ứng dụng di động có AI hỗ trợ.']],
['ent','CiMax Entertainment','creative',['AI music & film production.','Sản xuất âm nhạc và phim với AI.'],['New ways to tell stories.','Những cách kể chuyện mới.'],['Creative direction first, tools second.','Định hướng sáng tạo trước, công cụ sau.'],['AI-assisted audio and visuals.','Âm thanh, hình ảnh có AI hỗ trợ.']]];

// id, title, intro, category, date, minutes, cover, body — add real articles here
const ARTICLES=[];
const CATS=[['Artificial Intelligence','Trí tuệ nhân tạo'],['Emerging Technology','Công nghệ mới nổi'],['Digital Innovation','Đổi mới số'],['Future of Business','Tương lai kinh doanh'],['Creative Technology','Công nghệ sáng tạo']];
const STUDIO=[
[['Who We Are','Chúng tôi là ai'],['CiMax is an independent technology and venture studio.','CiMax là studio công nghệ và phát triển dự án độc lập.']],
[['Our Vision','Tầm nhìn'],['To create meaningful technology and ventures that shape a better-connected future.','Kiến tạo những sản phẩm công nghệ và mô hình kinh doanh có giá trị, góp phần định hình tương lai kết nối.']],
[['Our Philosophy','Triết lý'],['Think beyond conventions. Build with intention. Create with purpose. Grow with a long-term vision.','Nghĩ vượt khuôn mẫu. Xây dựng có chủ đích. Sáng tạo có mục tiêu. Phát triển với tầm nhìn dài hạn.']],
[['How We Work','Cách làm việc'],['Discover → Define → Design → Develop → Evolve.','Khám phá → Xác định → Thiết kế → Phát triển → Hoàn thiện.']],
[['Our Ecosystem','Hệ sinh thái'],['Technology builds the foundation, AI adds intelligence, creative media gives it a voice, and venture development turns it into opportunity.','Công nghệ tạo nền tảng, AI bổ sung trí tuệ, truyền thông sáng tạo tạo tiếng nói, phát triển dự án biến chúng thành cơ hội.']]];
