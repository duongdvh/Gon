(() => {
  'use strict';

  const words = {
    vi: {
      skip:'Bỏ qua điều hướng',navTools:'Công cụ',navAbout:'Về Gọn',eyebrow:'BỘ TIỆN ÍCH NHỎ, DÙNG MỖI NGÀY',heroTitle:'Việc nhỏ,',heroAccent:'làm nhanh.',heroDescription:'Tạo QR, xử lý chữ, tạo mật khẩu hay nén ảnh. Mở công cụ cần dùng và làm xong trong vài giây.',heroCta:'Chọn công cụ',workspaceEyebrow:'SẴN SÀNG KHI BẠN CẦN',toolsTitle:'Chọn một việc để bắt đầu',privacy:'Tệp và nội dung được xử lý ngay trên thiết bị của bạn.',textTool:'Xử lý văn bản',textToolSub:'Đếm, làm sạch, sắp xếp',qrTool:'Tạo mã QR',qrToolSub:'Chia sẻ liên kết, nội dung',passwordTool:'Tạo mật khẩu',passwordToolSub:'Ngẫu nhiên, an toàn',imageTool:'Nén ảnh',imageToolSub:'Giảm dung lượng ngay tại máy',noAccount:'Không tài khoản · Không tải tệp lên',textKicker:'VĂN BẢN',textTitle:'Làm gọn câu chữ',textLabel:'Nội dung của bạn',textPlaceholder:'Dán hoặc nhập văn bản tại đây...',clear:'Xóa nội dung',textActions:'Thao tác nhanh',trim:'Xóa khoảng trắng thừa',dedupe:'Bỏ dòng trùng',sortLines:'Sắp xếp dòng A → Z',uppercase:'CHỮ HOA',lowercase:'chữ thường',copyText:'Sao chép văn bản',chars:'ký tự',word:'từ',words:'từ',qrKicker:'CHIA SẺ NHANH',qrTitle:'Tạo mã QR',qrLabel:'Liên kết hoặc nội dung',qrPlaceholder:'https://... hoặc nhập nội dung bạn muốn chia sẻ',qrSize:'Kích thước ảnh',generateQR:'Tạo mã QR',downloadQR:'Tải ảnh PNG',qrPrivacy:'Mã QR được tạo trên trình duyệt. Nội dung không được gửi lên máy chủ.',passwordKicker:'BẢO MẬT CÁ NHÂN',passwordTitle:'Tạo mật khẩu mạnh',passwordLabel:'Mật khẩu mới',passwordPlaceholder:'Nhấn tạo để bắt đầu',notGenerated:'Chưa tạo',passwordLength:'Độ dài',includeChars:'Bao gồm ký tự',uppercaseChars:'Chữ hoa (A–Z)',lowercaseChars:'Chữ thường (a–z)',numbers:'Chữ số (0–9)',symbols:'Ký tự đặc biệt',generatePassword:'Tạo mật khẩu',passwordPrivacy:'Mật khẩu được tạo bằng bộ sinh số ngẫu nhiên bảo mật của trình duyệt.',imageKicker:'TỐI ƯU HÌNH ẢNH',imageTitle:'Nén ảnh ngay trên máy',dropTitle:'Thả ảnh vào đây hoặc chọn tệp',dropSub:'JPG, PNG hoặc WebP · Tối đa 20 MB',removeImage:'Bỏ ảnh',outputFormat:'Định dạng xuất',maxWidth:'Chiều rộng tối đa (px)',quality:'Chất lượng',compressImage:'Nén ảnh',downloadImage:'Tải ảnh đã nén',imagePrivacy:'Ảnh được xử lý trong trình duyệt và không được tải lên máy chủ.',aboutKicker:'LÀM RA ĐỂ DÙNG THẬT',aboutTitle:'Ít bước hơn. Gọn việc hơn.',aboutDescription:'Gọn tập hợp những tiện ích nhỏ thường ngày vào một nơi. Miễn phí, không cần tài khoản, ưu tiên quyền riêng tư.',meetMaker:'Tìm hiểu về người làm',footerCredit:'Một dự án nhỏ của Hải Dương',profileLink:'Profile',switchLang:'Switch to English',copied:'Đã sao chép.',nothingToCopy:'Chưa có nội dung để sao chép.',textCleaned:'Đã làm sạch văn bản.',textDeduped:'Đã bỏ các dòng trùng.',textSorted:'Đã sắp xếp các dòng.',chooseQR:'Nhập liên kết hoặc nội dung trước.',qrReady:'Mã QR đã sẵn sàng.',qrFailed:'Không thể tạo mã QR. Thử nội dung ngắn hơn.',qrUnavailable:'Thư viện QR chưa tải được. Kiểm tra kết nối mạng rồi tải lại trang.',chooseType:'Chọn ít nhất một loại ký tự.',generated:'Mật khẩu đã được tạo.',veryStrong:'Rất mạnh',strong:'Mạnh',medium:'Khá mạnh',weak:'Cần tăng độ dài hoặc nhóm ký tự.',chooseImage:'Chọn một tệp ảnh JPG, PNG hoặc WebP nhỏ hơn 20 MB.',imageReady:'Ảnh đã được nén.',imageFailed:'Không xử lý được ảnh này. Thử định dạng ảnh khác.',dropFile:'Hãy chọn tệp ảnh hợp lệ, tối đa 20 MB.',fileTooLarge:'Ảnh vượt quá giới hạn 20 MB.',imageNoSupport:'Trình duyệt không hỗ trợ xử lý ảnh này.',saved:'Đã tải ảnh xuống.',reduced:'nhỏ hơn',larger:'lớn hơn',sameSize:'gần bằng kích thước gốc',imageQualityHint:'Nén ảnh chỉ áp dụng với JPG và WebP; WebP thường cho tệp nhỏ hơn.',strengthCopy:'Độ an toàn ước tính',languageName:'Tiếng Việt'
    },
    en: {
      skip:'Skip navigation',navTools:'Tools',navAbout:'About',eyebrow:'SMALL TOOLS FOR EVERYDAY TASKS',heroTitle:'Small tasks,',heroAccent:'done quickly.',heroDescription:'Make a QR code, tidy text, generate a password, or compress an image. Open a tool and finish in seconds.',heroCta:'Explore tools',workspaceEyebrow:'READY WHEN YOU NEED IT',toolsTitle:'Choose a task to get started',privacy:'Your files and content are processed on your device.',textTool:'Text tools',textToolSub:'Count, clean, and sort',qrTool:'QR code maker',qrToolSub:'Share a link or message',passwordTool:'Password generator',passwordToolSub:'Random and secure',imageTool:'Image compressor',imageToolSub:'Reduce file size locally',noAccount:'No account · No uploads',textKicker:'TEXT',textTitle:'Tidy up your text',textLabel:'Your text',textPlaceholder:'Paste or type your text here...',clear:'Clear text',textActions:'Quick actions',trim:'Remove extra spaces',dedupe:'Remove duplicate lines',sortLines:'Sort lines A → Z',uppercase:'UPPERCASE',lowercase:'lowercase',copyText:'Copy text',chars:'characters',word:'word',words:'words',qrKicker:'SHARE IN A SNAP',qrTitle:'Make a QR code',qrLabel:'Link or content',qrPlaceholder:'https://... or enter what you want to share',qrSize:'Image size',generateQR:'Generate QR code',downloadQR:'Download PNG',qrPrivacy:'QR codes are generated in your browser. Your content is not sent to a server.',passwordKicker:'PERSONAL SECURITY',passwordTitle:'Create a strong password',passwordLabel:'New password',passwordPlaceholder:'Press generate to start',notGenerated:'Not generated',passwordLength:'Length',includeChars:'Include characters',uppercaseChars:'Uppercase (A–Z)',lowercaseChars:'Lowercase (a–z)',numbers:'Numbers (0–9)',symbols:'Symbols',generatePassword:'Generate password',passwordPrivacy:'Passwords use your browser’s cryptographically secure random generator.',imageKicker:'IMAGE OPTIMIZATION',imageTitle:'Compress an image locally',dropTitle:'Drop an image here or choose a file',dropSub:'JPG, PNG, or WebP · Up to 20 MB',removeImage:'Remove image',outputFormat:'Output format',maxWidth:'Maximum width (px)',quality:'Quality',compressImage:'Compress image',downloadImage:'Download compressed image',imagePrivacy:'Images are processed in your browser and are not uploaded.',aboutKicker:'MADE TO BE USEFUL',aboutTitle:'Fewer steps. Lighter work.',aboutDescription:'Gọn brings everyday mini utilities together in one place. Free to use, no account needed, and privacy-minded.',meetMaker:'Meet the maker',footerCredit:'A small project by Hai Duong',profileLink:'Profile',switchLang:'Chuyển sang tiếng Việt',copied:'Copied.',nothingToCopy:'There is nothing to copy yet.',textCleaned:'Text cleaned.',textDeduped:'Duplicate lines removed.',textSorted:'Lines sorted.',chooseQR:'Enter a link or some content first.',qrReady:'QR code is ready.',qrFailed:'Could not make this QR code. Try shorter content.',qrUnavailable:'The QR library did not load. Check your connection and reload.',chooseType:'Select at least one character type.',generated:'Password generated.',veryStrong:'Very strong',strong:'Strong',medium:'Good',weak:'Increase the length or add more character types.',chooseImage:'Choose a JPG, PNG, or WebP image under 20 MB.',imageReady:'Image compressed.',imageFailed:'Could not process this image. Try another format.',dropFile:'Choose a valid image file under 20 MB.',fileTooLarge:'This image is over the 20 MB limit.',imageNoSupport:'Your browser cannot process this image.',saved:'Image downloaded.',reduced:'smaller',larger:'larger',sameSize:'about the same size',imageQualityHint:'Compression applies to JPG and WebP; WebP usually creates a smaller file.',strengthCopy:'Estimated strength',languageName:'English'
    }
  };
  const moreWords = {
    vi: {
      extraTitle:'Chuyển đổi thêm',extraIntro:'Chọn định dạng đầu ra. Dữ liệu được xử lý trên thiết bị.',extraMode:'Loại chuyển đổi',extraChoose:'Chọn định dạng',extraFile:'Chọn tệp',extraRun:'Chuyển đổi',extraDownload:'Tải kết quả',extraNote:'PDF nhiều trang được tải thành ZIP. PDF sang TXT không nhận dạng chữ trong ảnh quét (không có OCR). Tối đa 100 trang.',converterTool:'Chuyển đổi PDF',converterToolSub:'Ảnh, DOCX, TXT ↔ PDF',convertKicker:'CHUYỂN ĐỔI TỆP',convertTitle:'Chuyển đổi tệp PDF',convertIntro:'Chọn loại tệp cần chuyển. Tệp được xử lý trực tiếp trên thiết bị của bạn.',convertImages:'Ảnh → PDF',convertDocx:'DOCX → PDF',convertDropImages:'Chọn một hoặc nhiều ảnh',convertImageLimit:'JPG, PNG, WebP, HEIC, HEIF · Tối đa 10 ảnh, 20 MB mỗi ảnh',convertDropDocx:'Chọn một tài liệu Word',convertDocxLimit:'DOCX · Tối đa 30 MB',convertImagesRun:'Tạo PDF từ ảnh',convertDocxRun:'Chuyển DOCX sang PDF',docxPreview:'Xem trước nội dung',convertImageNote:'Mỗi ảnh nằm trên một trang riêng. Không tải tệp lên máy chủ.',convertDocxNote:'Định dạng có thể khác tài liệu Word gốc. Nội dung được xử lý trên thiết bị.',convertNeedImage:'Hãy chọn ít nhất một ảnh.',convertNeedDocx:'Hãy chọn một tệp DOCX.',convertFileType:'Tệp chưa được hỗ trợ. Hãy chọn ảnh JPG, PNG, WebP, HEIC, HEIF hoặc tài liệu DOCX theo chế độ đã chọn.',convertImageMany:'Chỉ chọn tối đa 10 ảnh.',convertImageLarge:'Mỗi ảnh cần nhỏ hơn 20 MB.',convertDocxLarge:'Tài liệu DOCX cần nhỏ hơn 30 MB.',convertLibrariesMissing:'Thư viện chuyển đổi chưa tải được. Kiểm tra mạng rồi tải lại trang.',convertReady:'Đã tạo PDF.',convertFailed:'Không chuyển đổi được tệp này. Hãy thử tệp khác.',convertDocxFailed:'Không đọc được tài liệu DOCX. Hãy kiểm tra tệp rồi thử lại.',convertPreviewReady:'Đã đọc tài liệu. Kiểm tra phần xem trước trước khi tạo PDF.',convertPdfFailed:'Không tạo được PDF. Tài liệu có thể quá lớn.',convertFilesSelected:'tệp đã chọn',convertRemove:'Bỏ tệp',
      heroTitle:'Ý tưởng,',heroAccent:'thành việc làm được.',heroDescription:'Từ ý tưởng đến prompt và kế hoạch hành động cùng AI. Kèm những tiện ích nhỏ cho văn bản, PDF, QR và hình ảnh.',heroCta:'Bắt đầu với ý tưởng',ideaTool:'Ý tưởng → AI',ideaToolSub:'Tạo prompt và kế hoạch',pdfTool:'Gộp / tách PDF',pdfToolSub:'Xử lý tài liệu tại máy',jsonPretty:'Định dạng JSON',jsonMinify:'Thu gọn JSON',jsonReady:'JSON hợp lệ, đã cập nhật.',jsonInvalid:'JSON không hợp lệ:',ideaKicker:'AI IDEA LAB',ideaTitle:'Biến ý tưởng thành việc làm được',ideaIntro:'Mô tả điều bạn muốn tạo. Gọn sẽ soạn prompt rõ ràng và một lộ trình bắt đầu để bạn mang sang ChatGPT, Gemini, Claude hoặc công cụ AI khác.',ideaType:'Bạn muốn làm gì?',ideaWebsite:'Website / ứng dụng',ideaVideo:'Video ngắn',ideaSocial:'Bài đăng mạng xã hội',ideaImage:'Hình ảnh / thiết kế',ideaLearning:'Học tập / nghiên cứu',ideaBusiness:'Ý tưởng kinh doanh',ideaProblem:'Giải quyết vấn đề',ideaOther:'Việc khác',ideaOutputLanguage:'Ngôn ngữ đầu ra',ideaMainLabel:'Ý tưởng hoặc mục tiêu *',ideaMainPlaceholder:'Ví dụ: làm website giúp chủ quán nhỏ tạo menu QR và cập nhật món dễ dàng...',ideaAudience:'Ai sẽ dùng?',ideaAudiencePlaceholder:'Ví dụ: chủ quán cà phê nhỏ',ideaTone:'Phong cách mong muốn',toneClear:'Rõ ràng, thực tế',toneFriendly:'Thân thiện, gần gũi',toneCreative:'Sáng tạo, nổi bật',toneProfessional:'Chuyên nghiệp',ideaContext:'Thông tin nền, nền tảng hoặc chi tiết quan trọng',ideaContextPlaceholder:'Mục đích, nền tảng, thời lượng, tình huống hiện tại...',ideaLimits:'Giới hạn hoặc điều cần tránh',ideaLimitsPlaceholder:'Ngân sách, thời hạn, công cụ sẵn có, điều không muốn...',generateBrief:'Tạo prompt và kế hoạch',promptTab:'Prompt',planTab:'Kế hoạch',resultLabel:'Kết quả được tạo',copyResult:'Sao chép',downloadPlan:'Tải prompt + kế hoạch (.md)',ideaLocalNote:'Nội dung được tạo trên thiết bị này, không gửi tới dịch vụ AI. Sao chép prompt sang công cụ AI bạn chọn.',needIdea:'Hãy mô tả ý tưởng hoặc mục tiêu trước.',ideaReady:'Đã tạo prompt và kế hoạch. Bạn có thể chỉnh sửa trước khi sao chép.',promptCopied:'Đã sao chép nội dung đang xem.',pdfKicker:'TÀI LIỆU',pdfTitle:'Gộp hoặc trích trang PDF',pdfIntro:'Chọn nhiều tệp để gộp theo thứ tự, hoặc lấy riêng các trang cần dùng. Tệp được xử lý trong trình duyệt.',mergePdf:'Gộp PDF',extractPdf:'Trích trang',dropPdf:'Thả tệp PDF hoặc chọn tệp',pdfLimit:'Tối đa 10 tệp · 50 MB mỗi tệp',pageRanges:'Trang cần trích',rangeHint:'Ghi số trang, dải trang hoặc kết hợp; số trang bắt đầu từ 1.',runPdf:'Gộp các PDF',runExtract:'Tạo PDF từ các trang chọn',downloadPdf:'Tải PDF',pdfPrivacy:'Tài liệu không được tải lên máy chủ. PDF mã hóa hoặc có hạn chế quyền có thể không xử lý được.',pdfLibraryMissing:'Thư viện PDF chưa tải được. Kiểm tra mạng rồi tải lại trang.',pdfNeedOne:'Hãy chọn ít nhất một tệp PDF.',pdfNeedTwo:'Chọn ít nhất hai tệp PDF để gộp.',pdfReadyMerge:'Đã ghép PDF.',pdfReadyExtract:'Đã trích trang PDF.',pdfFail:'Không xử lý được PDF này. Có thể tệp bị lỗi, mã hóa hoặc không được hỗ trợ.',pdfBadRange:'Dải trang không hợp lệ hoặc vượt quá số trang trong tệp.',pdfFileType:'Chỉ nhận tệp PDF.',pdfMany:'Bạn có thể chọn tối đa 10 tệp.',pdfLarge:'Mỗi tệp cần nhỏ hơn 50 MB.',removeFile:'Xóa tệp',moveUp:'Chuyển lên',moveDown:'Chuyển xuống',pdfCount:'tệp',promptIntroHeading:'Vai trò và yêu cầu',promptOutputHeading:'Đầu ra mong muốn',promptInputIdea:'Ý tưởng / mục tiêu',promptInputAudience:'Người dùng / đối tượng',promptInputContext:'Thông tin nền',promptInputConstraints:'Giới hạn',promptInputTone:'Phong cách',promptInstructions:'Hãy nêu giả định trước khi bắt đầu nếu còn thiếu dữ kiện. Ưu tiên một phiên bản đầu khả thi, chia nhỏ bước làm, chỉ rõ điểm cần kiểm tra và tránh tự bịa thông tin.',planHeading:'Kế hoạch bắt đầu',planAcceptance:'Tiêu chí hoàn thành',planStep1:'Làm rõ mục tiêu và người dùng',planTask1:'Viết một câu mô tả kết quả cần đạt; xác định ai dùng và vấn đề nào được giải quyết.',planStep2:'Chốt phạm vi bản đầu',planTask2:'Liệt kê tính năng hoặc nội dung bắt buộc, điều để sau và giới hạn thực tế.',planStep3:'Tạo bản nháp / phiên bản nhỏ nhất',planTask3:'Chia việc thành phần nhỏ có thể làm và xem lại; chọn công cụ phù hợp.',planStep4:'Thử với tình huống thật',planTask4:'Kiểm tra trên thiết bị hoặc với người dùng đại diện; ghi lại lỗi và điểm gây khó hiểu.',planStep5:'Hoàn thiện và chia sẻ',planTask5:'Sửa các vấn đề quan trọng, chuẩn bị hướng dẫn sử dụng và xác định bước tiếp theo.',planCriterion1:'Kết quả giải quyết đúng mục tiêu đã nêu.',planCriterion2:'Người dùng mục tiêu có thể hiểu và sử dụng bản đầu.',planCriterion3:'Các giới hạn, dữ liệu và chi phí được ghi rõ.',planCriterion4:'Có cách kiểm tra kết quả và tiêu chí dừng.',taskHintWebsite:'Gồm nhu cầu người dùng, cấu trúc trang, luồng chính, tính năng bản đầu, công nghệ phù hợp và cách kiểm tra.',taskHintVideo:'Gồm ý tưởng chủ đạo, câu mở đầu thu hút, lời thoại, cảnh quay, chữ trên màn hình, âm thanh và lời kêu gọi.',taskHintSocial:'Gồm mục tiêu bài đăng, góc tiếp cận, vài câu mở đầu, nội dung chính, CTA và gợi ý định dạng.',taskHintImage:'Gồm chủ thể, bối cảnh, bố cục, ánh sáng, bảng màu, phong cách, tỷ lệ khung hình và chi tiết cần tránh.',taskHintLearning:'Gồm kiến thức nền, lộ trình theo buổi, ví dụ, bài thực hành, câu hỏi tự kiểm tra và cách nhận phản hồi.',taskHintBusiness:'Gồm khách hàng, vấn đề, giá trị đề xuất, cách kiểm chứng nhu cầu, bản thử nghiệm, kênh tiếp cận và chỉ số.',taskHintProblem:'Gồm triệu chứng, nguyên nhân khả dĩ, câu hỏi cần xác minh, lựa chọn xử lý, rủi ro và bước thử ít rủi ro.',taskHintOther:'Làm rõ kết quả mong muốn, cách thực hiện, tài nguyên, rủi ro và cách đánh giá.'
    },
    en: {
      extraTitle:'More conversions',extraIntro:'Choose an output format. Files are processed on your device.',extraMode:'Conversion type',extraChoose:'Choose a format',extraFile:'Choose a file',extraRun:'Convert',extraDownload:'Download result',extraNote:'Multiple PDF pages download as a ZIP. PDF to TXT does not recognize scanned text (no OCR). Maximum 100 pages.',converterTool:'PDF converter',converterToolSub:'Images, DOCX, TXT ↔ PDF',convertKicker:'FILE CONVERTER',convertTitle:'Convert PDF files',convertIntro:'Choose a file type to convert. Files are processed directly on your device.',convertImages:'Images → PDF',convertDocx:'DOCX → PDF',convertDropImages:'Choose one or more images',convertImageLimit:'JPG, PNG, WebP, HEIC, HEIF · Up to 10 images, 20 MB each',convertDropDocx:'Choose a Word document',convertDocxLimit:'DOCX · Up to 30 MB',convertImagesRun:'Create PDF from images',convertDocxRun:'Convert DOCX to PDF',docxPreview:'Content preview',convertImageNote:'Each image gets its own page. Files are not uploaded.',convertDocxNote:'Formatting may differ from the original Word document. Content stays on your device.',convertNeedImage:'Choose at least one image.',convertNeedDocx:'Choose a DOCX file.',convertFileType:'Unsupported file. Choose a JPG, PNG, WebP, HEIC or HEIF image, or a DOCX document for the selected mode.',convertImageMany:'Choose up to 10 images.',convertImageLarge:'Each image must be under 20 MB.',convertDocxLarge:'The DOCX document must be under 30 MB.',convertLibrariesMissing:'Conversion libraries did not load. Check your connection and reload.',convertReady:'PDF created.',convertFailed:'Could not convert this file. Try another file.',convertDocxFailed:'Could not read this DOCX document. Check the file and try again.',convertPreviewReady:'Document loaded. Review the preview before creating a PDF.',convertPdfFailed:'Could not create the PDF. The document may be too large.',convertFilesSelected:'files selected',convertRemove:'Remove file',
      heroTitle:'Ideas,',heroAccent:'made actionable.',heroDescription:'Turn an idea into an AI prompt and an actionable plan. Plus everyday tools for text, PDFs, QR codes, and images.',heroCta:'Start with an idea',ideaTool:'Idea → AI',ideaToolSub:'Build a prompt and plan',pdfTool:'Merge / split PDF',pdfToolSub:'Process documents locally',jsonPretty:'Format JSON',jsonMinify:'Minify JSON',jsonReady:'Valid JSON, updated.',jsonInvalid:'Invalid JSON:',ideaKicker:'AI IDEA LAB',ideaTitle:'Turn an idea into a clear next step',ideaIntro:'Describe what you want to make. Gọn drafts a detailed prompt and a starting plan you can take to ChatGPT, Gemini, Claude, or another AI tool.',ideaType:'What are you making?',ideaWebsite:'Website / app',ideaVideo:'Short video',ideaSocial:'Social media post',ideaImage:'Image / design',ideaLearning:'Learning / research',ideaBusiness:'Business idea',ideaProblem:'Solve a problem',ideaOther:'Something else',ideaOutputLanguage:'Output language',ideaMainLabel:'Idea or goal *',ideaMainPlaceholder:'Example: make a website that helps small cafés create a QR menu and update dishes easily...',ideaAudience:'Who will use it?',ideaAudiencePlaceholder:'Example: owners of small cafés',ideaTone:'Preferred style',toneClear:'Clear and practical',toneFriendly:'Friendly and approachable',toneCreative:'Creative and distinctive',toneProfessional:'Professional',ideaContext:'Context, platform, or important details',ideaContextPlaceholder:'Purpose, platform, length, current situation...',ideaLimits:'Constraints or things to avoid',ideaLimitsPlaceholder:'Budget, deadline, available tools, things to avoid...',generateBrief:'Build prompt and plan',promptTab:'Prompt',planTab:'Plan',resultLabel:'Generated result',copyResult:'Copy',downloadPlan:'Download prompt + plan (.md)',ideaLocalNote:'Generated on this device and not sent to an AI service. Copy the prompt into the AI tool you choose.',needIdea:'Describe your idea or goal first.',ideaReady:'Prompt and plan are ready. You can edit them before copying.',promptCopied:'Copied the current text.',pdfKicker:'DOCUMENTS',pdfTitle:'Merge PDFs or extract pages',pdfIntro:'Choose multiple files to merge in order, or extract only the pages you need. Files are processed in your browser.',mergePdf:'Merge PDFs',extractPdf:'Extract pages',dropPdf:'Drop PDF files here or choose files',pdfLimit:'Up to 10 files · 50 MB per file',pageRanges:'Pages to extract',rangeHint:'Enter page numbers or ranges, separated by commas. Page numbering starts at 1.',runPdf:'Merge PDFs',runExtract:'Create PDF from selected pages',downloadPdf:'Download PDF',pdfPrivacy:'Documents are not uploaded. Encrypted PDFs or files with permission restrictions may not work.',pdfLibraryMissing:'The PDF library did not load. Check your connection and reload.',pdfNeedOne:'Choose at least one PDF file.',pdfNeedTwo:'Choose at least two PDF files to merge.',pdfReadyMerge:'PDFs merged.',pdfReadyExtract:'Pages extracted.',pdfFail:'Could not process this PDF. It may be damaged, encrypted, or unsupported.',pdfBadRange:'The page range is invalid or exceeds the number of pages in the file.',pdfFileType:'Only PDF files are accepted.',pdfMany:'You can choose up to 10 files.',pdfLarge:'Each file must be under 50 MB.',removeFile:'Remove file',moveUp:'Move up',moveDown:'Move down',pdfCount:'files',promptIntroHeading:'Role and request',promptOutputHeading:'Requested deliverables',promptInputIdea:'Idea / goal',promptInputAudience:'Audience',promptInputContext:'Context',promptInputConstraints:'Constraints',promptInputTone:'Style',promptInstructions:'State assumptions when information is missing. Prioritize a feasible first version, break work into manageable steps, identify checks, and never invent facts.',planHeading:'Getting started',planAcceptance:'Done when',planStep1:'Clarify the goal and audience',planTask1:'Write one sentence describing the outcome; identify who will use it and what problem it solves.',planStep2:'Set the first-version scope',planTask2:'List must-have features or content, what can wait, and practical constraints.',planStep3:'Create a small first draft',planTask3:'Break work into reviewable pieces and choose suitable tools.',planStep4:'Try a real scenario',planTask4:'Check on target devices or with representative users; note defects and confusing parts.',planStep5:'Refine and share',planTask5:'Fix the important issues, prepare usage notes, and define the next step.',planCriterion1:'The result addresses the stated goal.',planCriterion2:'A target user can understand and use the first version.',planCriterion3:'Constraints, data, and costs are documented.',planCriterion4:'There is a way to verify the result and know when to stop.',taskHintWebsite:'Cover user needs, page structure, main flow, MVP features, suitable technology, and how to verify it.',taskHintVideo:'Cover the concept, hook, spoken script, scenes, on-screen text, sound, and call to action.',taskHintSocial:'Cover the post goal, angle, opening options, main copy, CTA, and suggested format.',taskHintImage:'Cover subject, setting, composition, lighting, palette, style, aspect ratio, and what to avoid.',taskHintLearning:'Cover prerequisites, a session-by-session path, examples, practice, self-check questions, and feedback.',taskHintBusiness:'Cover customers, pain point, value proposition, validation, a small experiment, reach, and metrics.',taskHintProblem:'Cover symptoms, possible causes, facts to verify, options, risks, and a low-risk first step.',taskHintOther:'Clarify the desired outcome, approach, resources, risks, and how success will be evaluated.'
    }
  };
  let language = localStorage.getItem('gon-language') === 'en' ? 'en' : 'vi';
  const t = key => moreWords[language][key] || words[language][key] || key;
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];

  function setLanguage(next) {
    language = next;
    localStorage.setItem('gon-language', language);
    document.documentElement.lang = language;
    $$('[data-i18n]').forEach(node => { node.textContent = t(node.dataset.i18n); });
    $$('[data-i18n-placeholder]').forEach(node => { node.placeholder = t(node.dataset.i18nPlaceholder); });
    $('#language-button').innerHTML = `${language === 'vi' ? 'EN' : 'VI'} <span aria-hidden="true">↗</span>`;
    $('#language-button').setAttribute('aria-label', t('switchLang'));
    $('#password-copy').setAttribute('aria-label', language === 'vi' ? 'Sao chép mật khẩu' : 'Copy password');
    $('#text-count').textContent = countText($('#text-input').value);
    $('#quality-value').textContent = `${$('#image-quality').value}%`;
    $('#result-tab-prompt').textContent = t('promptTab');
    $('#result-tab-plan').textContent = t('planTab');
    $('#idea-language').value = language;
    $('#idea-main').placeholder = ideaHints[language][$('#idea-type').value] || ideaHints[language].other;
    $('#pdf-run span').textContent = pdfMode === 'merge' ? t('runPdf') : t('runExtract');
    renderPdfFiles();
    updateConverterMode();
    updateStrengthLabel();
  }

  function setStatus(selector, message) { $(selector).textContent = message; }
  function countText(value) {
    const count = Array.from(value).length;
    const list = value.trim() ? value.trim().split(/\s+/u).length : 0;
    const wordLabel = list === 1 ? t('word') : t('words');
    return `${count.toLocaleString(language)} ${t('chars')} · ${list.toLocaleString(language)} ${wordLabel}`;
  }

  $('#language-button').addEventListener('click', () => setLanguage(language === 'vi' ? 'en' : 'vi'));
  $$('.tool-tab').forEach((tab, index, tabs) => {
    const activate = () => {
      tabs.forEach(item => {
        const active = item === tab;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', String(active));
        item.tabIndex = active ? 0 : -1;
        const panel = $(`#panel-${item.dataset.panel}`);
        panel.hidden = !active;
        panel.classList.toggle('is-active', active);
      });
    };
    tab.addEventListener('click', activate);
    tab.addEventListener('keydown', event => {
      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const targetIndex = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowDown' ? 1 : tabs.length - 1)) % tabs.length;
      tabs[targetIndex].focus();
      tabs[targetIndex].click();
    });
  });

  const ideaHints = {
    vi: {website:'Ví dụ: làm website giúp chủ quán nhỏ tạo menu QR và cập nhật món dễ dàng...',video:'Ví dụ: video TikTok 30 giây giới thiệu cách tiết kiệm thời gian với AI...',social:'Ví dụ: bài đăng Facebook giới thiệu dịch vụ thiết kế website cho cửa hàng nhỏ...',image:'Ví dụ: ảnh bìa cho video về học tiếng Anh, phong cách tươi sáng và dễ đọc...',learning:'Ví dụ: lộ trình 4 tuần học HTML/CSS để tự làm trang giới thiệu cá nhân...',business:'Ví dụ: dịch vụ đặt lịch online đơn giản cho tiệm làm đẹp ở địa phương...',problem:'Ví dụ: tìm cách giảm thời gian trả lời các câu hỏi lặp lại của khách hàng...',other:'Mô tả kết quả bạn muốn tạo hoặc vấn đề bạn muốn giải quyết...'},
    en: {website:'Example: a website that lets small cafés create a QR menu and easily update dishes...',video:'Example: a 30-second TikTok about saving time with AI...',social:'Example: a Facebook post introducing web design for small shops...',image:'Example: a cover image for an English-learning video, bright and easy to read...',learning:'Example: a four-week HTML/CSS path to build a personal profile page...',business:'Example: a simple online booking service for local beauty salons...',problem:'Example: reduce time spent answering repeated customer questions...',other:'Describe the outcome you want or the problem you want to solve...'}
  };
  $('#idea-type').addEventListener('change', () => { $('#idea-main').placeholder = ideaHints[language][$('#idea-type').value] || ideaHints[language].other; });

  const typeNames = {
    vi:{website:'website hoặc ứng dụng',video:'video ngắn',social:'bài đăng mạng xã hội',image:'hình ảnh hoặc thiết kế',learning:'lộ trình học tập hoặc nghiên cứu',business:'ý tưởng kinh doanh',problem:'giải pháp cho vấn đề',other:'sản phẩm hoặc nội dung'},
    en:{website:'a website or app',video:'a short video',social:'a social media post',image:'an image or design',learning:'a learning or research path',business:'a business idea',problem:'a solution to a problem',other:'a product or piece of content'}
  };
  const planSteps = {
    vi:{
      website:[['Xác định người dùng và việc họ cần làm','Viết 2–3 tình huống sử dụng quan trọng nhất.'],['Phác thảo cấu trúc và luồng chính','Vẽ nhanh các màn hình; ghi rõ hành động từ đầu đến kết quả.'],['Làm bản đầu và kiểm tra','Ưu tiên luồng chính; thử trên điện thoại và máy tính.'],['Hoàn thiện và đưa lên mạng','Sửa lỗi, bổ sung hướng dẫn ngắn và kiểm tra liên kết.']],
      video:[['Chốt người xem và thông điệp','Viết một câu về điều người xem cần nhớ sau video.'],['Viết hook, lời thoại và nhịp cảnh','Mở bằng điểm thu hút; chia nội dung theo mốc thời gian.'],['Quay hoặc tạo tư liệu rồi dựng bản nháp','Thêm phụ đề dễ đọc, hình minh họa và âm thanh phù hợp.'],['Xem lại và xuất bản','Kiểm tra khung dọc, âm lượng, chính tả và CTA.']],
      social:[['Chọn mục tiêu và người đọc','Chọn một mục tiêu chính: giải thích, tương tác hoặc chuyển đổi.'],['Tạo góc nội dung và câu mở đầu','Viết vài hook khác nhau; giữ thông điệp nhất quán.'],['Soạn bản đăng và hình đi kèm','Dùng câu ngắn, thông tin có căn cứ và CTA tự nhiên.'],['Kiểm tra rồi đăng','Rà chính tả, liên kết, quyền hình ảnh và theo dõi phản hồi.']],
      image:[['Viết brief hình ảnh','Chốt chủ thể, thông điệp, nền tảng và tỷ lệ khung hình.'],['Chọn phong cách và tham chiếu','Gom màu sắc, ánh sáng, bố cục và ví dụ mong muốn.'],['Tạo vài phương án','So sánh khả năng đọc, độ rõ chủ thể và tính nhất quán.'],['Chỉnh sửa và xuất đúng kích thước','Kiểm tra trên màn hình đích, nén ảnh và lưu định dạng phù hợp.']],
      learning:[['Xác định trình độ hiện tại và mục tiêu','Chọn một sản phẩm cuối cùng để chứng minh đã học được.'],['Chia mục tiêu thành các buổi ngắn','Mỗi buổi có một khái niệm, một ví dụ và một bài tập.'],['Thực hành và nhận phản hồi','Làm bài nhỏ, so với tiêu chí và ghi lại chỗ chưa hiểu.'],['Ôn lại và áp dụng vào sản phẩm','Tạo một dự án nhỏ ghép các kiến thức đã học.']],
      business:[['Xác minh vấn đề của khách hàng','Phỏng vấn hoặc quan sát một nhóm khách hàng mục tiêu.'],['Đề xuất giá trị và mô hình thử','Mô tả kết quả có ích và cách cung cấp nó.'],['Chạy thử nhỏ, chi phí thấp','Thử với một nhóm hẹp trước khi đầu tư lớn.'],['Đo kết quả rồi quyết định','Theo dõi nhu cầu, chi phí và phản hồi; tiếp tục hoặc điều chỉnh.']],
      problem:[['Mô tả vấn đề bằng dữ kiện','Ghi thời điểm, tần suất, tác động và ví dụ cụ thể.'],['Tìm nguyên nhân có thể kiểm chứng','Phân biệt triệu chứng với nguyên nhân; hỏi người liên quan.'],['So sánh các phương án xử lý','Đánh giá hiệu quả, chi phí, rủi ro và khả năng đảo ngược.'],['Thử phương án nhỏ và đo lại','Đặt mốc kiểm tra trước; giữ hoặc đổi hướng theo kết quả.']],
      other:[['Làm rõ kết quả mong muốn','Viết tiêu chí để biết việc đã hoàn thành.'],['Chia việc thành các bước nhỏ','Nêu đầu vào, công cụ, người phụ trách và phụ thuộc.'],['Tạo bản đầu để nhận phản hồi','Làm phần quan trọng nhất trước, tránh thêm phạm vi sớm.'],['Kiểm tra và hoàn thiện','So kết quả với mục tiêu, sửa điểm vướng và ghi bước tiếp theo.']]
    },
    en:{
      website:[['Identify users and their main task','Write two or three important use cases.'],['Sketch the structure and core flow','Roughly map screens and the path from start to outcome.'],['Build a first version and check it','Prioritize the main flow; try it on phone and desktop.'],['Refine and publish','Fix issues, add a short guide, and check links.']],
      video:[['Set the audience and message','Write one sentence describing what viewers should remember.'],['Draft the hook, script, and scene rhythm','Open with a hook and divide content by time.'],['Create footage and edit a draft','Add readable captions, visuals, and suitable sound.'],['Review and publish','Check vertical framing, audio, spelling, and CTA.']],
      social:[['Choose a goal and audience','Pick one main goal: explain, engage, or convert.'],['Develop an angle and opening lines','Draft a few hooks and keep the message consistent.'],['Write the post and supporting visual','Use concise copy, supported claims, and a natural CTA.'],['Review and publish','Check spelling, links, image rights, and responses.']],
      image:[['Write the image brief','Set the subject, message, platform, and aspect ratio.'],['Choose a style and references','Collect examples for color, lighting, and composition.'],['Create a few alternatives','Compare readability, subject clarity, and consistency.'],['Refine and export','Check on the target screen, compress, and save a suitable format.']],
      learning:[['Set the starting level and goal','Choose a final artifact that demonstrates what you learned.'],['Break the goal into short sessions','Give each session one concept, example, and exercise.'],['Practice and get feedback','Complete a small task and note what remains unclear.'],['Review and apply the learning','Build a small project using the skills together.']],
      business:[['Validate the customer problem','Interview or observe a small target group.'],['Define value and a test model','Describe the useful outcome and how to deliver it.'],['Run a low-cost experiment','Test with a narrow group before making a large investment.'],['Measure and decide','Track demand, cost, and feedback; continue or adjust.']],
      problem:[['Describe the problem with evidence','Record timing, frequency, impact, and concrete examples.'],['Find testable possible causes','Separate symptoms from causes and ask people involved.'],['Compare response options','Assess impact, cost, risk, and reversibility.'],['Test a small change and measure again','Set a review point and keep or change direction based on results.']],
      other:[['Clarify the desired outcome','Write criteria that show when the task is complete.'],['Break the work into small steps','List inputs, tools, owner, and dependencies.'],['Make a first draft for feedback','Do the most important part first and avoid early scope creep.'],['Review and refine','Compare with the goal, fix friction, and define the next step.']]
    }
  };
  let activeIdeaOutput = 'prompt';
  function planFor(type, languageCode, goal, audience, constraints) {
    const local = languageCode === 'vi';
    const steps = planSteps[languageCode][type] || planSteps[languageCode].other;
    const title = local ? 'Kế hoạch bắt đầu' : 'Getting started';
    let output = `# ${title}\n\n`;
    if (goal) output += `${local ? '**Mục tiêu:**' : '**Goal:**'} ${goal}\n`;
    if (audience) output += `${local ? '**Đối tượng:**' : '**Audience:**'} ${audience}\n`;
    if (constraints) output += `${local ? '**Giới hạn:**' : '**Constraints:**'} ${constraints}\n`;
    output += '\n';
    steps.forEach((step,index) => { output += `## ${index + 1}. ${step[0]}\n- [ ] ${step[1]}\n\n`; });
    output += `## ${local ? 'Tiêu chí hoàn thành' : 'Done when'}\n- [ ] ${local ? 'Kết quả giải quyết đúng mục tiêu đã nêu.' : 'The result addresses the stated goal.'}\n- [ ] ${local ? 'Người dùng mục tiêu hiểu và dùng được bản đầu.' : 'A target user can understand and use the first version.'}\n- [ ] ${local ? 'Giới hạn và điểm cần kiểm tra được ghi lại.' : 'Constraints and checks are documented.'}\n`;
    return output;
  }
  function buildPrompt() {
    const type = $('#idea-type').value;
    const goal = $('#idea-main').value.trim();
    if (!goal) { $('#idea-main').focus(); setStatus('#idea-status', t('needIdea')); return; }
    const outputLanguage = $('#idea-language').value;
    const local = outputLanguage === 'vi';
    const audience = $('#idea-audience').value.trim();
    const context = $('#idea-context').value.trim();
    const constraints = $('#idea-limits').value.trim();
    const tone = t($('#idea-tone option:checked').dataset.i18n);
    const taskHint = t(`taskHint${type[0].toUpperCase()}${type.slice(1)}`);
    const heading = local ? 'Bạn là một cộng sự AI thực tế, biết đặt câu hỏi và biến yêu cầu thành kết quả có thể sử dụng.' : 'You are a practical AI collaborator who asks useful questions and turns requests into usable outcomes.';
    const fields = local ? {
      task:'## Việc cần làm',goal:'## Ý tưởng / mục tiêu',audience:'## Người dùng / đối tượng',context:'## Thông tin nền',limits:'## Giới hạn',tone:'## Phong cách',deliver:'## Yêu cầu đầu ra',output:'## Định dạng trả lời'
    } : {task:'## Task',goal:'## Idea / goal',audience:'## Audience',context:'## Context',limits:'## Constraints',tone:'## Style',deliver:'## Deliverables',output:'## Response format'};
    const lines=[heading,'',`${fields.task}: ${typeNames[outputLanguage][type] || typeNames[outputLanguage].other}`,`${fields.goal}: ${goal}`];
    if (audience) lines.push(`${fields.audience}: ${audience}`);
    if (context) lines.push(`${fields.context}: ${context}`);
    if (constraints) lines.push(`${fields.limits}: ${constraints}`);
    lines.push(`${fields.tone}: ${tone}`,`${fields.deliver}: ${taskHint}`,`${fields.output}: ${local ? 'Trả lời bằng tiếng Việt. Nêu giả định rõ ràng, đưa ví dụ cụ thể và kết thúc bằng các bước thực hiện có thể kiểm tra.' : 'Respond in English. State assumptions clearly, give concrete examples, and finish with verifiable next steps.'}`, '',local ? 'Trước khi bắt đầu, chỉ hỏi những thông tin còn thiếu có ảnh hưởng lớn đến kết quả. Nếu đã đủ dữ kiện, hãy làm luôn. Không tự bịa thông tin; chia rõ điều đã biết và điều đang giả định.' : 'Before starting, ask only for missing information that materially affects the result. If there is enough information, proceed. Do not invent facts; separate known information from assumptions.');
    $('#idea-output').value=lines.join('\n');
    $('#idea-result').hidden=false;
    activeIdeaOutput='prompt'; showIdeaOutput();
    $('#idea-result').scrollIntoView({behavior:'smooth',block:'nearest'});
    setStatus('#idea-status',t('ideaReady'));
  }
  function showIdeaOutput() {
    const local=$('#idea-language').value==='vi';
    const isPrompt=activeIdeaOutput==='prompt';
    $('#idea-output').value=isPrompt ? $('#idea-output').dataset.prompt || $('#idea-output').value : planFor($('#idea-type').value,$('#idea-language').value,$('#idea-main').value.trim(),$('#idea-audience').value.trim(),$('#idea-limits').value.trim());
    $('#idea-output').dataset.prompt=isPrompt ? $('#idea-output').value : $('#idea-output').dataset.prompt;
    $('#result-tab-prompt').classList.toggle('is-active',isPrompt);$('#result-tab-prompt').setAttribute('aria-selected',String(isPrompt));
    $('#result-tab-plan').classList.toggle('is-active',!isPrompt);$('#result-tab-plan').setAttribute('aria-selected',String(!isPrompt));
    $('#idea-output').setAttribute('aria-label',isPrompt?(local?'Prompt cho công cụ AI':'Prompt for an AI tool'):(local?'Kế hoạch thực hiện':'Execution plan'));
  }
  $('#idea-output').addEventListener('input',()=>{if(activeIdeaOutput==='prompt')$('#idea-output').dataset.prompt=$('#idea-output').value;});
  $('#idea-generate').addEventListener('click',buildPrompt);
  $('#result-tab-prompt').addEventListener('click',()=>{activeIdeaOutput='prompt';showIdeaOutput();});
  $('#result-tab-plan').addEventListener('click',()=>{activeIdeaOutput='plan';showIdeaOutput();});
  $('#idea-copy').addEventListener('click',()=>copyText($('#idea-output').value,'#idea-status'));
  $('#idea-download').addEventListener('click',()=>{
    const local=$('#idea-language').value==='vi';
    const prompt=$('#idea-output').dataset.prompt || $('#idea-output').value;
    const plan=activeIdeaOutput==='plan'?$('#idea-output').value:planFor($('#idea-type').value,$('#idea-language').value,$('#idea-main').value.trim(),$('#idea-audience').value.trim(),$('#idea-limits').value.trim());
    const blob=new Blob([`${local?'# Prompt':'# Prompt'}\n\n${prompt}\n\n---\n\n${plan}`],{type:'text/markdown;charset=utf-8'});
    const anchor=document.createElement('a');anchor.href=URL.createObjectURL(blob);anchor.download='gon-ai-prompt-plan.md';anchor.click();setTimeout(()=>URL.revokeObjectURL(anchor.href),1000);
  });

  let pdfMode='merge';
  let pdfFiles=[];
  let pdfOutputUrl='';
  const pdfInput=$('#pdf-files');
  function renderPdfFiles(){
    const list=$('#pdf-file-list');list.replaceChildren();
    pdfFiles.forEach((file,index)=>{
      const row=document.createElement('li');row.className='pdf-file-item';
      const number=document.createElement('span');number.className='pdf-file-number';number.textContent=String(index+1);
      const info=document.createElement('span');info.className='pdf-file-info';
      const name=document.createElement('strong');name.textContent=file.name;
      const size=document.createElement('small');size.textContent=formatBytes(file.size);
      info.append(name,size);
      const actions=document.createElement('span');actions.className='pdf-file-actions';
      [[-1,'↑','moveUp'],[1,'↓','moveDown'],[0,'×','removeFile']].forEach(([delta,label,key])=>{
        const button=document.createElement('button');button.type='button';button.textContent=label;button.title=t(key);button.setAttribute('aria-label',`${t(key)}: ${file.name}`);
        if(key==='removeFile')button.addEventListener('click',()=>{pdfFiles.splice(index,1);renderPdfFiles();$('#pdf-result').hidden=true;});
        else{button.disabled=(delta===-1&&index===0)||(delta===1&&index===pdfFiles.length-1);button.addEventListener('click',()=>{const target=index+delta;[pdfFiles[index],pdfFiles[target]]=[pdfFiles[target],pdfFiles[index]];renderPdfFiles();});}
        actions.append(button);
      });
      row.append(number,info,actions);list.append(row);
    });
  }
  function addPdfFiles(fileList){
    const incoming=[...fileList];
    for(const file of incoming){
      if(file.type!=='application/pdf'&&!file.name.toLowerCase().endsWith('.pdf')){setStatus('#pdf-status',t('pdfFileType'));continue;}
      if(file.size>50*1024*1024){setStatus('#pdf-status',t('pdfLarge'));continue;}
      if(pdfFiles.length>=10){setStatus('#pdf-status',t('pdfMany'));break;}
      pdfFiles.push(file);
    }
    renderPdfFiles();$('#pdf-result').hidden=true;
  }
  pdfInput.addEventListener('change',event=>{addPdfFiles(event.target.files);pdfInput.value='';});
  $('#pdf-drop').addEventListener('dragover',event=>{event.preventDefault();$('#pdf-drop').classList.add('is-dragging');});
  $('#pdf-drop').addEventListener('dragleave',()=>$('#pdf-drop').classList.remove('is-dragging'));
  $('#pdf-drop').addEventListener('drop',event=>{event.preventDefault();$('#pdf-drop').classList.remove('is-dragging');addPdfFiles(event.dataTransfer.files);});
  function setPdfMode(mode){
    pdfMode=mode;const merge=mode==='merge';
    $('#pdf-mode-merge').classList.toggle('is-active',merge);$('#pdf-mode-merge').setAttribute('aria-pressed',String(merge));
    $('#pdf-mode-split').classList.toggle('is-active',!merge);$('#pdf-mode-split').setAttribute('aria-pressed',String(!merge));
    $('#pdf-range-wrap').hidden=merge;$('#pdf-run span').textContent=merge?t('runPdf'):t('runExtract');$('#pdf-result').hidden=true;
  }
  $('#pdf-mode-merge').addEventListener('click',()=>setPdfMode('merge'));
  $('#pdf-mode-split').addEventListener('click',()=>setPdfMode('split'));
  function parsePdfRanges(value,pageCount){
    const result=[];const seen=new Set();
    for(const raw of value.split(',')){
      const part=raw.trim();const match=part.match(/^(\d+)(?:\s*-\s*(\d+))?$/);
      if(!match)throw new Error('range');
      const start=Number(match[1]),end=Number(match[2]||match[1]);
      if(start<1||end<start||end>pageCount)throw new Error('range');
      for(let page=start;page<=end;page++){if(!seen.has(page)){seen.add(page);result.push(page-1);}}
    }
    if(!result.length)throw new Error('range');
    return result;
  }
  $('#pdf-run').addEventListener('click',async()=>{
    if(typeof PDFLib==='undefined'){setStatus('#pdf-status',t('pdfLibraryMissing'));return;}
    if(!pdfFiles.length){setStatus('#pdf-status',t('pdfNeedOne'));return;}
    if(pdfMode==='merge'&&pdfFiles.length<2){setStatus('#pdf-status',t('pdfNeedTwo'));return;}
    const button=$('#pdf-run');button.disabled=true;
    try{
      const result=await PDFLib.PDFDocument.create();
      if(pdfMode==='merge'){
        for(const file of pdfFiles){
          const source=await PDFLib.PDFDocument.load(await file.arrayBuffer());
          const pages=await result.copyPages(source,source.getPageIndices());pages.forEach(page=>result.addPage(page));
        }
      }else{
        const source=await PDFLib.PDFDocument.load(await pdfFiles[0].arrayBuffer());
        const pageIndexes=parsePdfRanges($('#pdf-ranges').value,source.getPageCount());
        const pages=await result.copyPages(source,pageIndexes);pages.forEach(page=>result.addPage(page));
      }
      const bytes=await result.save();const blob=new Blob([bytes],{type:'application/pdf'});
      if(pdfOutputUrl)URL.revokeObjectURL(pdfOutputUrl);pdfOutputUrl=URL.createObjectURL(blob);
      $('#pdf-download').href=pdfOutputUrl;$('#pdf-download').download=pdfMode==='merge'?'gon-pdf-merged.pdf':'gon-pdf-pages.pdf';
      $('#pdf-result-info').textContent=`${pdfMode==='merge'?t('pdfReadyMerge'):t('pdfReadyExtract')} · ${formatBytes(blob.size)}`;
      $('#pdf-result').hidden=false;setStatus('#pdf-status',pdfMode==='merge'?t('pdfReadyMerge'):t('pdfReadyExtract'));
    }catch(error){setStatus('#pdf-status',error.message==='range'?t('pdfBadRange'):t('pdfFail'));}
    finally{button.disabled=false;}
  });

  let convertMode='images',convertFiles=[],convertDocxHtml='',convertOutputUrl=null,convertPreviewReady=false;
  const convertInput=$('#convert-files');
  function updateConverterMode(){
    const images=convertMode==='images';
    $('#convert-mode-images').classList.toggle('is-active',images);$('#convert-mode-images').setAttribute('aria-pressed',String(images));
    $('#convert-mode-docx').classList.toggle('is-active',!images);$('#convert-mode-docx').setAttribute('aria-pressed',String(!images));
    convertInput.accept=images?'image/*':'.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document';convertInput.multiple=images;
    $('#convert-drop-title').textContent=t(images?'convertDropImages':'convertDropDocx');$('#convert-drop-sub').textContent=t(images?'convertImageLimit':'convertDocxLimit');
    $('#convert-run-label').textContent=t(images?'convertImagesRun':'convertDocxRun');$('#convert-note').textContent=t(images?'convertImageNote':'convertDocxNote');
    $('#convert-file-list').hidden=!images;$('#docx-preview-wrap').hidden=images||!convertPreviewReady;$('#convert-run').hidden=images?!convertFiles.length:!convertPreviewReady;
    $('#convert-result').hidden=true;setStatus('#convert-status','');
  }
  function renderConvertFiles(){
    const list=$('#convert-file-list');list.replaceChildren();
    convertFiles.forEach((file,index)=>{const item=document.createElement('li');item.className='pdf-file-item';const info=document.createElement('span');info.className='pdf-file-info';const name=document.createElement('strong');name.textContent=file.name;const size=document.createElement('small');size.textContent=formatBytes(file.size);info.append(name,size);const remove=document.createElement('button');remove.type='button';remove.className='convert-remove';remove.textContent='×';remove.setAttribute('aria-label',`${t('convertRemove')}: ${file.name}`);remove.addEventListener('click',()=>{convertFiles.splice(index,1);renderConvertFiles();$('#convert-result').hidden=true;$('#convert-run').hidden=!convertFiles.length;});item.append(info,remove);list.append(item);});
    list.hidden=convertMode!=='images'||!convertFiles.length;$('#convert-run').hidden=convertMode==='images'&&!convertFiles.length;
  }
  function addConvertFiles(files){
    if(convertMode==='docx'){
      const file=files[0];if(!file)return;
      if(!file.name.toLowerCase().endsWith('.docx')){setStatus('#convert-status',t('convertFileType'));return;}
      if(file.size>30*1024*1024){setStatus('#convert-status',t('convertDocxLarge'));return;}
      convertFiles=[file];convertPreviewReady=false;convertDocxHtml='';$('#docx-preview').replaceChildren();$('#docx-preview-wrap').hidden=true;$('#convert-run').hidden=true;$('#convert-result').hidden=true;
      if(typeof mammoth==='undefined'){setStatus('#convert-status',t('convertLibrariesMissing'));return;}
      setStatus('#convert-status',t('convertPreviewReady'));
      file.arrayBuffer().then(arrayBuffer=>mammoth.convertToHtml({arrayBuffer})).then(result=>{convertDocxHtml=sanitizeDocxHtml(result.value);$('#docx-preview').innerHTML=convertDocxHtml||`<p>${t('convertPreviewReady')}</p>`;convertPreviewReady=true;$('#docx-preview-wrap').hidden=false;$('#convert-run').hidden=false;setStatus('#convert-status',t('convertPreviewReady'));}).catch(()=>{convertFiles=[];$('#convert-run').hidden=true;setStatus('#convert-status',t('convertDocxFailed'));});
      return;
    }
    let conversionIssue='';
    for(const file of files){
      if(!/^image\/(jpeg|png|webp|heic|heif|heic-sequence|heif-sequence)$/i.test(file.type) && !((!file.type || file.type === 'application/octet-stream') && /\.(jpe?g|png|webp|heic|heif)$/i.test(file.name))){conversionIssue=t('convertFileType');continue;}
      if(file.size>20*1024*1024){conversionIssue=t('convertImageLarge');continue;}
      if(convertFiles.length>=10){conversionIssue=t('convertImageMany');break;}
      convertFiles.push(file);
    }
    renderConvertFiles();$('#convert-result').hidden=true;setStatus('#convert-status',[convertFiles.length?`${convertFiles.length} ${t('convertFilesSelected')}`:'',conversionIssue].filter(Boolean).join(' · '));
  }
  function sanitizeDocxHtml(html){
    const parsed=new DOMParser().parseFromString(html,'text/html');const allowed=new Set(['P','H1','H2','H3','H4','H5','H6','UL','OL','LI','STRONG','EM','B','I','U','S','BLOCKQUOTE','TABLE','THEAD','TBODY','TR','TD','TH','BR','HR','A','IMG','SUP','SUB']);
    function clean(node){const fragment=document.createDocumentFragment();for(const child of node.childNodes){if(child.nodeType===Node.TEXT_NODE){fragment.append(document.createTextNode(child.nodeValue||''));continue;}if(child.nodeType!==Node.ELEMENT_NODE)continue;const tag=child.tagName;if(!allowed.has(tag)){fragment.append(clean(child));continue;}const el=document.createElement(tag.toLowerCase());if(tag==='A'){const href=child.getAttribute('href')||'';if(/^https?:\/\//i.test(href)){el.href=href;el.rel='noreferrer';}}if(tag==='IMG'){const src=child.getAttribute('src')||'';if(!/^data:image\/(png|jpeg|gif|webp);base64,/i.test(src))continue;el.src=src;el.alt=child.getAttribute('alt')||'';el.loading='lazy';el.style.maxWidth='100%';}if(tag==='TD'||tag==='TH'){const span=Number(child.getAttribute('colspan'));if(span>1&&span<10)el.colSpan=span;}el.append(clean(child));fragment.append(el);}return fragment;}
    const root=document.createElement('div');root.append(clean(parsed.body));return root.innerHTML;
  }
  $('#convert-mode-images').addEventListener('click',()=>{convertMode='images';convertFiles=[];convertPreviewReady=false;renderConvertFiles();updateConverterMode();});
  $('#convert-mode-docx').addEventListener('click',()=>{convertMode='docx';convertFiles=[];convertPreviewReady=false;$('#docx-preview').replaceChildren();renderConvertFiles();updateConverterMode();});
  convertInput.addEventListener('change',event=>{addConvertFiles(event.target.files);convertInput.value='';});
  $('#convert-drop').addEventListener('dragover',event=>{event.preventDefault();$('#convert-drop').classList.add('is-dragging');});
  $('#convert-drop').addEventListener('dragleave',()=>$('#convert-drop').classList.remove('is-dragging'));
  $('#convert-drop').addEventListener('drop',event=>{event.preventDefault();$('#convert-drop').classList.remove('is-dragging');addConvertFiles(event.dataTransfer.files);});
  const isHeicFile = file => /^image\/(heic|heif|heic-sequence|heif-sequence)$/i.test(file.type) || /\.(heic|heif)$/i.test(file.name);
  let heicLibraryPromise;
  function loadHeicLibrary() {
    if (typeof window.heic2any === 'function') return Promise.resolve(window.heic2any);
    if (!heicLibraryPromise) {
      heicLibraryPromise = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/heic2any/0.0.4/heic2any.min.js';
        script.onload = () => typeof window.heic2any === 'function' ? resolve(window.heic2any) : reject(new Error('heic-library'));
        script.onerror = () => { script.remove(); reject(new Error('heic-library')); };
        document.head.appendChild(script);
      }).catch(error => { heicLibraryPromise = null; throw error; });
    }
    return heicLibraryPromise;
  }
  async function decodeHeicImage(file) {
    try {
      const convert = await loadHeicLibrary();
      const decoded = await convert({blob:file, toType:'image/jpeg', quality:0.92});
      const image = Array.isArray(decoded) ? decoded[0] : decoded;
      if (!(image instanceof Blob) || !image.size) throw new Error('heic-decode');
      return image;
    } catch (error) {
      throw new Error(error.message === 'heic-library' ? 'heic-library' : 'heic-decode');
    }
  }
  function imageToPngBytes(file){return new Promise((resolve,reject)=>{const image=new Image();const url=URL.createObjectURL(file);image.onload=()=>{try{if(image.width*image.height>40000000)throw new Error('large');const canvas=document.createElement('canvas');canvas.width=image.width;canvas.height=image.height;const context=canvas.getContext('2d');if(!context)throw new Error('canvas');context.drawImage(image,0,0);const data=canvas.toDataURL('image/png').split(',')[1];const raw=atob(data);const bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);resolve({bytes,width:image.width,height:image.height});}catch(error){reject(error);}finally{URL.revokeObjectURL(url);}};image.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('image'));};image.src=url;});}
  $('#convert-run').addEventListener('click',async()=>{
    if(convertMode==='images'&&!convertFiles.length){setStatus('#convert-status',t('convertNeedImage'));return;}
    if(convertMode==='docx'&&(!convertFiles.length||!convertPreviewReady)){setStatus('#convert-status',t('convertNeedDocx'));return;}
    if(typeof PDFLib==='undefined'||(convertMode==='docx'&&typeof html2pdf==='undefined')){setStatus('#convert-status',t('convertLibrariesMissing'));return;}
    const button=$('#convert-run');button.disabled=true;
    try{
      let blob;
      if(convertMode==='images'){
        const pdf=await PDFLib.PDFDocument.create();
        for(const [index,file] of convertFiles.entries()){setStatus('#convert-status',language==='vi'?`Đang xử lý ảnh ${index+1}/${convertFiles.length}…`:`Processing image ${index+1}/${convertFiles.length}…`);const source=isHeicFile(file)?await decodeHeicImage(file):file;const image=await imageToPngBytes(source);const embedded=await pdf.embedPng(image.bytes);const maxW=595,maxH=842,scale=Math.min(maxW/image.width,maxH/image.height);const width=Math.max(1,image.width*scale),height=Math.max(1,image.height*scale);const page=pdf.addPage([width,height]);page.drawImage(embedded,{x:0,y:0,width,height});}
        blob=new Blob([await pdf.save()],{type:'application/pdf'});
      }else{
        const source=$('#docx-preview');blob=await html2pdf().set({margin:[12,12,12,12],filename:'gon-converted.pdf',image:{type:'jpeg',quality:0.96},html2canvas:{scale:1.5,useCORS:false,backgroundColor:'#ffffff'},jsPDF:{unit:'mm',format:'a4',orientation:'portrait'}}).from(source).outputPdf('blob');
      }
      if(convertOutputUrl)URL.revokeObjectURL(convertOutputUrl);convertOutputUrl=URL.createObjectURL(blob);$('#convert-download').href=convertOutputUrl;
      const baseName=(convertFiles[0]?.name||'gon-document').replace(/\.[^.]+$/,'').replace(/[^\p{L}\p{N}_-]+/gu,'-').slice(0,60)||'gon-document';$('#convert-download').download=convertMode==='images'?'gon-images.pdf':`${baseName}.pdf`;
      $('#convert-result-info').textContent=`${t('convertReady')} · ${formatBytes(blob.size)}`;$('#convert-result').hidden=false;setStatus('#convert-status',t('convertReady'));
    }catch(error){setStatus('#convert-status',error.message==='heic-library'?(language==='vi'?'Không tải được bộ giải mã HEIC. Hãy kiểm tra kết nối mạng và thử lại.':'Could not load the HEIC decoder. Check your connection and try again.'):error.message==='heic-decode'?(language==='vi'?'Không đọc được ảnh HEIC/HEIF này. Tệp có thể bị hỏng hoặc không được hỗ trợ.':'Could not decode this HEIC/HEIF file. It may be damaged or unsupported.'):(convertMode==='docx'?t('convertPdfFailed'):t('convertFailed')));}
    finally{button.disabled=false;}
  });

  $('#text-input').addEventListener('input', event => { $('#text-count').textContent = countText(event.target.value); });
  $('#text-clear').addEventListener('click', () => { $('#text-input').value = ''; $('#text-count').textContent = countText(''); $('#text-input').focus(); setStatus('#text-status', ''); });
  $$('[data-text-action]').forEach(button => button.addEventListener('click', () => {
    const input = $('#text-input');
    const value = input.value;
    const lines = value.split(/\r?\n/u);
    switch (button.dataset.textAction) {
      case 'trim': input.value = value.split(/\r?\n/u).map(line => line.trim().replace(/\s+/gu, ' ')).join('\n').trim(); setStatus('#text-status', t('textCleaned')); break;
      case 'dedupe': input.value = [...new Set(lines.map(line => line.trim()).filter(Boolean))].join('\n'); setStatus('#text-status', t('textDeduped')); break;
      case 'sort': input.value = lines.filter(line => line.trim()).sort((a,b) => a.localeCompare(b, language, {sensitivity:'base'})).join('\n'); setStatus('#text-status', t('textSorted')); break;
      case 'upper': input.value = value.toLocaleUpperCase(language); setStatus('#text-status', t('textCleaned')); break;
      case 'lower': input.value = value.toLocaleLowerCase(language); setStatus('#text-status', t('textCleaned')); break;
      case 'jsonPretty': case 'jsonMinify':
        try { const parsed=JSON.parse(value);input.value=JSON.stringify(parsed,null,button.dataset.textAction==='jsonPretty'?2:0);setStatus('#text-status',t('jsonReady')); }
        catch(error){setStatus('#text-status',`${t('jsonInvalid')} ${error.message}`);}
        break;
    }
    $('#text-count').textContent = countText(input.value);
  }));

  async function copyText(value, statusSelector) {
    if (!value) { setStatus(statusSelector, t('nothingToCopy')); return; }
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(value);
      else {
        const temporary = document.createElement('textarea');
        temporary.value = value; temporary.setAttribute('readonly', ''); temporary.style.position = 'fixed'; temporary.style.opacity = '0'; document.body.appendChild(temporary); temporary.select();
        const copied = document.execCommand('copy'); temporary.remove();
        if (!copied) throw new Error('Clipboard unavailable');
      }
      setStatus(statusSelector, t('copied'));
    } catch { setStatus(statusSelector, language === 'vi' ? 'Không sao chép được. Hãy chọn và sao chép thủ công.' : 'Could not copy. Select and copy the text manually.'); }
  }
  $('#text-copy').addEventListener('click', () => copyText($('#text-input').value, '#text-status'));
  $('#password-copy').addEventListener('click', () => copyText($('#password-output').value, '#password-status'));

  let qrInstance;
  $('#qr-generate').addEventListener('click', () => {
    const value = $('#qr-input').value.trim();
    if (!value) { setStatus('#qr-status', t('chooseQR')); return; }
    if (typeof QRCode === 'undefined') { setStatus('#qr-status', t('qrUnavailable')); return; }
    try {
      const size = Number($('#qr-size').value);
      const host = $('#qr-canvas'); host.innerHTML = '';
      qrInstance = new QRCode(host, {text:value,width:size,height:size,colorDark:'#14231f',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M});
      $('#qr-result').hidden = false; setStatus('#qr-status', t('qrReady'));
    } catch { setStatus('#qr-status', t('qrFailed')); }
  });
  $('#qr-download').addEventListener('click', () => {
    const canvas = $('#qr-canvas canvas');
    const image = $('#qr-canvas img');
    const url = canvas ? canvas.toDataURL('image/png') : image?.src;
    if (!url) return;
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'gon-qr.png'; anchor.click();
  });

  const characterSets = {
    upper: 'ABCDEFGHJKLMNPQRSTUVWXYZ',
    lower: 'abcdefghijkmnopqrstuvwxyz',
    number: '23456789',
    symbol: '!@#$%&*+-=?_'
  };
  function randomIndex(max) {
    const ceiling = Math.floor(0x100000000 / max) * max;
    const sample = new Uint32Array(1);
    do { crypto.getRandomValues(sample); } while (sample[0] >= ceiling);
    return sample[0] % max;
  }
  function secureShuffle(list) {
    for (let i = list.length - 1; i > 0; i--) { const j = randomIndex(i + 1); [list[i], list[j]] = [list[j], list[i]]; }
    return list;
  }
  function updateStrengthLabel() {
    const field = $('#password-output');
    if (!field.value) { $('#strength-fill').style.width = '0'; $('#strength-label').textContent = t('notGenerated'); return; }
    const categories = [$('#include-upper').checked, $('#include-lower').checked, $('#include-number').checked, $('#include-symbol').checked].filter(Boolean).length;
    const score = Math.min(100, Math.round((Number($('#password-length').value) / 64 * 55) + (categories / 4 * 45)));
    $('#strength-fill').style.width = `${score}%`;
    $('#strength-label').textContent = score >= 78 ? t('veryStrong') : score >= 58 ? t('strong') : score >= 38 ? t('medium') : t('weak');
  }
  $('#password-length').addEventListener('input', () => { $('#length-value').value = $('#password-length').value; updateStrengthLabel(); });
  ['upper','lower','number','symbol'].forEach(type => $(`#include-${type}`).addEventListener('change', updateStrengthLabel));
  $('#password-generate').addEventListener('click', () => {
    const selected = Object.entries(characterSets).filter(([key]) => $(`#include-${key}`).checked).map(([,set]) => set);
    if (!selected.length) { setStatus('#password-status', t('chooseType')); return; }
    const length = Number($('#password-length').value);
    const pool = selected.join('');
    const result = selected.map(set => set[randomIndex(set.length)]);
    while (result.length < length) result.push(pool[randomIndex(pool.length)]);
    $('#password-output').value = secureShuffle(result).join('');
    updateStrengthLabel(); setStatus('#password-status', t('generated'));
  });

  const maxFileBytes = 20 * 1024 * 1024;
  let sourceUrl = '';
  let outputUrl = '';
  let selectedFile = null;
  const imageInput = $('#image-file');
  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    const units = ['KB','MB','GB']; let value = bytes / 1024; let index = 0;
    while (value >= 1024 && index < units.length - 1) { value /= 1024; index++; }
    return `${value.toFixed(value >= 10 ? 1 : 2)} ${units[index]}`;
  }
  function clearImage() {
    if (sourceUrl) URL.revokeObjectURL(sourceUrl);
    if (outputUrl) URL.revokeObjectURL(outputUrl);
    sourceUrl = ''; outputUrl = ''; selectedFile = null; imageInput.value = '';
    $('#image-settings').hidden = true; $('#image-result').hidden = true; $('#drop-zone').hidden = false; $('#image-status').textContent = '';
  }
  async function loadImage(file) {
    if (!file) return;
    if (!['image/jpeg','image/png','image/webp'].includes(file.type) && !(!file.type && /\.(jpe?g|png|webp)$/i.test(file.name))) { setStatus('#image-status', language === 'vi' ? 'Công cụ nén ảnh chỉ hỗ trợ JPG, PNG hoặc WebP.' : 'Image compression supports JPG, PNG or WebP only.'); return; }
    if (file.size > maxFileBytes) { setStatus('#image-status', t('fileTooLarge')); return; }
    clearImage(); selectedFile = file; sourceUrl = URL.createObjectURL(file);
    $('#image-filename').textContent = file.name; $('#image-original-size').textContent = formatBytes(file.size);
    $('#image-settings').hidden = false; $('#drop-zone').hidden = true;
  }
  imageInput.addEventListener('change', event => loadImage(event.target.files?.[0]));
  $('#image-reset').addEventListener('click', clearImage);
  $('#image-quality').addEventListener('input', () => { $('#quality-value').textContent = `${$('#image-quality').value}%`; });
  $('#drop-zone').addEventListener('dragover', event => { event.preventDefault(); $('#drop-zone').classList.add('is-dragging'); });
  $('#drop-zone').addEventListener('dragleave', () => $('#drop-zone').classList.remove('is-dragging'));
  $('#drop-zone').addEventListener('drop', event => { event.preventDefault(); $('#drop-zone').classList.remove('is-dragging'); loadImage(event.dataTransfer.files?.[0]); });
  $('#image-compress').addEventListener('click', async () => {
    if (!selectedFile) { setStatus('#image-status', t('chooseImage')); return; }
    const button = $('#image-compress'); button.disabled = true;
    try {
      let bitmap;
      if ('createImageBitmap' in window) bitmap = await createImageBitmap(selectedFile);
      else bitmap = await new Promise((resolve,reject) => { const image = new Image(); image.onload = () => resolve(image); image.onerror = reject; image.src = sourceUrl; });
      const cap = Math.min(6000, Math.max(256, Number($('#image-width').value) || 1920));
      const factor = Math.min(1, cap / bitmap.width);
      const width = Math.max(1, Math.round(bitmap.width * factor));
      const height = Math.max(1, Math.round(bitmap.height * factor));
      const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
      const context = canvas.getContext('2d', {alpha:$('#image-format').value !== 'image/jpeg'});
      if ($('#image-format').value === 'image/jpeg') { context.fillStyle = '#ffffff'; context.fillRect(0,0,width,height); }
      context.drawImage(bitmap, 0, 0, width, height);
      if (typeof bitmap.close === 'function') bitmap.close();
      const mime = $('#image-format').value;
      const blob = await new Promise(resolve => canvas.toBlob(resolve, mime, Number($('#image-quality').value) / 100));
      if (!blob) throw new Error('Image conversion failed');
      if (outputUrl) URL.revokeObjectURL(outputUrl);
      outputUrl = URL.createObjectURL(blob);
      $('#image-preview').src = outputUrl;
      const extension = mime === 'image/jpeg' ? 'jpg' : 'webp';
      $('#image-download').href = outputUrl; $('#image-download').download = `gon-image.${extension}`;
      $('#image-result-size').textContent = `${width} × ${height} px · ${formatBytes(blob.size)}`;
      const difference = selectedFile.size - blob.size;
      const percent = Math.round(Math.abs(difference) / selectedFile.size * 100);
      $('#image-savings').textContent = difference > 0 ? `${percent}% ${t('reduced')}` : difference < 0 ? `${percent}% ${t('larger')}` : t('sameSize');
      $('#image-result').hidden = false; setStatus('#image-status', t('imageReady'));
    } catch { setStatus('#image-status', t('imageFailed')); }
    finally { button.disabled = false; }
  });

  $('#year').textContent = new Date().getFullYear();
  setLanguage(language);
})();
