import { Ionicons } from '@expo/vector-icons';
import { Href, router } from 'expo-router';
import { PropsWithChildren, useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

const C = {
  bg: '#F8FAFC',
  card: '#FFFFFF',
  ink: '#0F172A',
  text: '#334155',
  muted: '#64748B',
  line: '#CBD5E1',
  soft: '#E2E8F0',
  primary: '#2BB9F2',
  primarySoft: '#E0F2FE',
};

type IconName = keyof typeof Ionicons.glyphMap;

const jobs = [
  ['UI/UX Designer', 'Design Studio', 'TP. HCM', '12 - 18 triệu', 'Hybrid'],
  ['Product Designer', 'SaaS Việt', 'Remote', '15 - 25 triệu', 'Remote'],
  ['Thiết kế đồ họa', 'Agency One', 'Đà Nẵng', '10 - 14 triệu', 'Văn phòng'],
  ['UX Researcher', 'Fintech Lab', 'Hà Nội', '18 - 28 triệu', 'Hybrid'],
];

const exp = [
  ['UX/UI Designer', 'Design Agency - TP. HCM', 'Tháng 3/2025 - Hiện nay', 'Thiết kế 10+ dự án mobile app và tối ưu luồng người dùng cho hệ thống CRM.'],
  ['Thực tập sinh Thiết kế', 'Freelance Project', 'Tháng 01/2024 - Tháng 02/2025', 'Xây dựng bộ nhận diện thương hiệu và UI cơ bản cho cửa hàng địa phương.'],
];

function go(path: Href) {
  router.push(path);
}

function Screen({
  children,
  tab,
}: PropsWithChildren<{
  tab?: 'jobs' | 'saved' | 'profile';
}>) {
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.phone}>
        <ScrollView
          bounces={false}
          contentContainerStyle={[s.scroll, tab && s.scrollWithTabs]}
          keyboardShouldPersistTaps="handled"
          persistentScrollbar
          scrollIndicatorInsets={{ right: 2 }}
          showsVerticalScrollIndicator>
          {children}
        </ScrollView>
        {tab ? <Tabs active={tab} /> : null}
      </View>
    </SafeAreaView>
  );
}

function IconButton({ icon, onPress }: { icon: IconName; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [s.iconButton, pressed && s.pressed]}>
      <Ionicons color={C.text} name={icon} size={22} />
    </Pressable>
  );
}

function Header({ title, menu = false }: { title: string; menu?: boolean }) {
  return (
    <View style={s.header}>
      <IconButton icon={menu ? 'menu-outline' : 'chevron-back'} onPress={() => (menu ? go('/job-seeker/menu') : router.back())} />
      <Text style={s.headerTitle}>{title}</Text>
      <IconButton icon="notifications-outline" onPress={() => go('/job-seeker/notifications')} />
    </View>
  );
}

function Button({ children, onPress, ghost = false }: PropsWithChildren<{ onPress: () => void; ghost?: boolean }>) {
  const [active, setActive] = useState(false);

  function handlePress() {
    setActive(true);
    setTimeout(() => {
      onPress();
      setActive(false);
    }, 140);
  }

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        s.button,
        ghost && s.ghostButton,
        active && s.buttonActive,
        ghost && active && s.ghostButtonActive,
        pressed && s.pressed,
      ]}>
      <Text style={[s.buttonText, ghost && s.ghostButtonText, active && s.buttonTextActive]}>
        {children}
      </Text>
    </Pressable>
  );
}

function Section({ children }: PropsWithChildren) {
  return <Text style={s.section}>{children}</Text>;
}

function Chip({ label, active = false, onPress }: { label: string; active?: boolean; onPress?: () => void }) {
  const [selected, setSelected] = useState(active);

  function handlePress() {
    setSelected((value) => !value);
    if (onPress) {
      setTimeout(onPress, 140);
    }
  }

  return (
    <Pressable onPress={handlePress} style={({ pressed }) => [s.chip, selected && s.chipActive, pressed && s.pressed]}>
      <Text style={[s.chipText, selected && s.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

function Field({ label, placeholder, multiline = false }: { label: string; placeholder?: string; multiline?: boolean }) {
  return (
    <View style={s.field}>
      <Text style={s.label}>{label}</Text>
      <TextInput multiline={multiline} placeholder={placeholder} placeholderTextColor="#94A3B8" style={[s.input, multiline && s.textarea]} />
    </View>
  );
}

function JobCard({ item, saved = false }: { item: string[]; saved?: boolean }) {
  const [bookmarked, setBookmarked] = useState(saved);

  return (
    <Pressable onPress={() => go('/job-seeker/detail')} style={({ pressed }) => [s.jobCard, pressed && s.pressed]}>
      <View style={s.logo}><Ionicons color={C.primary} name="color-palette-outline" size={24} /></View>
      <View style={s.grow}>
        <Text style={s.cardTitle}>{item[0]}</Text>
        <Text style={s.meta}>{item[1]} - {item[2]}</Text>
        <Text style={s.pay}>{item[3]} - {item[4]}</Text>
      </View>
      <Pressable
        hitSlop={12}
        onPress={(event) => {
          event.stopPropagation();
          setBookmarked((value) => !value);
        }}>
        <Ionicons
          color={bookmarked ? C.primary : '#94A3B8'}
          name={bookmarked ? 'bookmark' : 'bookmark-outline'}
          size={22}
        />
      </Pressable>
    </Pressable>
  );
}

function Tabs({ active }: { active: 'jobs' | 'saved' | 'profile' }) {
  const items: [typeof active, string, IconName, Href][] = [
    ['jobs', 'Việc làm', 'briefcase-outline', '/job-seeker'],
    ['saved', 'Đã lưu', 'bookmark-outline', '/job-seeker/saved'],
    ['profile', 'Hồ sơ', 'person-outline', '/job-seeker/profile'],
  ];
  return (
    <View style={s.tabs}>
      {items.map(([key, label, icon, path]) => (
        <Pressable key={key} onPress={() => go(path)} style={s.tab}>
          <Ionicons color={active === key ? C.primary : '#94A3B8'} name={icon} size={22} />
          <Text style={[s.tabText, active === key && s.tabActive]}>{label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

function MenuRow({ icon, label, path }: { icon: IconName; label: string; path: Href }) {
  return (
    <Pressable onPress={() => go(path)} style={s.menuRow}>
      <Ionicons color={C.primary} name={icon} size={22} />
      <Text style={s.menuLabel}>{label}</Text>
      <Ionicons color="#94A3B8" name="chevron-forward" size={20} />
    </Pressable>
  );
}

export function JobsScreen() {
  return (
    <Screen tab="jobs">
      <Header title="Việc làm" menu />
      <View style={s.hero}>
        <Text style={s.heroTitle}>Tìm công việc phù hợp với bạn</Text>
        <Text style={s.body}>Gợi ý mới dựa trên hồ sơ, kỹ năng và vị trí mong muốn.</Text>
      </View>
      <Pressable onPress={() => go('/job-seeker/search')} style={s.search}>
        <Ionicons color="#94A3B8" name="search-outline" size={20} />
        <Text style={s.searchText}>Thiết kế UI/UX</Text>
      </Pressable>
      <View style={s.row}><Chip label="Remote" active /><Chip label="Design" /><Chip label="Fresher" /></View>
      <Section>Việc làm đề xuất</Section>
      {jobs.slice(0, 3).map((item) => <JobCard key={item[0]} item={item} />)}
    </Screen>
  );
}

export function SearchScreen() {
  return (
    <Screen>
      <Header title="Tìm kiếm việc làm" />
      <View style={s.searchLine}>
        <View style={[s.search, s.searchGrow]}><Ionicons color="#94A3B8" name="search-outline" size={20} /><TextInput defaultValue="Thiết kế UI/UX" style={s.searchInput} /></View>
        <Pressable onPress={() => go('/job-seeker/filter')} style={s.filter}><Text style={s.filterText}>Lọc</Text></Pressable>
      </View>
      <Section>Từ khóa phổ biến</Section>
      <View style={s.wrap}>{['Remote', 'Design', 'Thực tập', 'Fresher', 'UX/UI'].map((x) => <Chip key={x} label={x} onPress={() => go('/job-seeker/results')} />)}</View>
      <Section>Tìm kiếm gần đây</Section>
      {['Product Designer', 'Thực tập Marketing', 'Frontend Developer'].map((x) => (
        <Pressable key={x} onPress={() => go('/job-seeker/results')} style={s.history}><Ionicons color="#94A3B8" name="time-outline" size={18} /><Text style={s.searchText}>{x}</Text></Pressable>
      ))}
    </Screen>
  );
}

export function FilterScreen() {
  return (
    <Screen>
      <Header title="Bộ lọc" />
      <Section>Loại hình công việc</Section>
      <View style={s.option}>{['Toàn thời gian', 'Bán thời gian', 'Thực tập'].map((x, i) => <Chip key={x} label={x} active={i === 0} />)}</View>
      <Section>Hình thức làm việc</Section>
      <View style={s.option}>{['Tại văn phòng', 'Hybrid', 'Từ xa'].map((x, i) => <Chip key={x} label={x} active={i === 1} />)}</View>
      <Section>Mức lương</Section>
      <View style={s.readonly}><Text style={s.searchText}>5 triệu - 15 triệu</Text></View>
      <View style={s.action}><Button onPress={() => go('/job-seeker/results')}>Áp dụng bộ lọc</Button></View>
    </Screen>
  );
}

export function ResultsScreen() {
  return <Screen><Header title="Kết quả tìm kiếm" /><Text style={s.count}>45 kết quả phù hợp</Text>{jobs.map((item) => <JobCard key={item[0]} item={item} />)}</Screen>;
}

export function JobDetailScreen() {
  return (
    <Screen>
      <Header title="Chi tiết" />
      <View style={s.centerCard}><View style={s.bigLogo}><Ionicons color={C.primary} name="color-palette-outline" size={34} /></View><Text style={s.bigTitle}>UI/UX Designer</Text><Text style={s.meta}>Design Studio - TP. HCM</Text><View style={s.rowCenter}><Chip label="Hybrid" active /><Chip label="12 - 18 triệu" /></View></View>
      <Section>Mô tả công việc</Section><Text style={s.body}>Thiết kế giao diện mobile app, xây dựng prototype, phối hợp với Product Owner và developer để cải thiện trải nghiệm người dùng.</Text>
      <Section>Yêu cầu công việc</Section><Text style={s.body}>Có tư duy UX tốt, sử dụng Figma thành thạo, biết đọc dữ liệu sản phẩm và giao tiếp rõ ràng với đội phát triển.</Text>
      <Section>Kỹ năng</Section><View style={s.wrap}>{['Figma', 'Prototype', 'User flow', 'Design system'].map((x) => <Chip key={x} label={x} />)}</View>
      <View style={s.action}><Button onPress={() => go('/job-seeker/choose-cv')}>Ứng tuyển ngay</Button></View>
    </Screen>
  );
}

export function ApplyConfirmScreen() {
  return (
    <Screen>
      <Header title="Xác nhận" />
      <View style={s.centerCard}><Ionicons color={C.primary} name="document-text-outline" size={44} /><Text style={s.bigTitle}>UI/UX Designer</Text><Text style={s.meta}>Design Studio - TP. HCM</Text></View>
      <Section>CV ứng tuyển</Section><Doc title="CV_UIUX_NguyenMinh.pdf" active />
      <Field label="Thư giới thiệu" placeholder="Tôi quan tâm đến vị trí này..." multiline />
      <Button onPress={() => go('/job-seeker/applications/success')}>Gửi hồ sơ</Button>
    </Screen>
  );
}

function Doc({ title, active = false }: { title: string; active?: boolean }) {
  const [selected, setSelected] = useState(active);

  return (
    <Pressable onPress={() => setSelected((value) => !value)} style={[s.doc, selected && s.docActive]}>
      <Ionicons color={C.primary} name={selected ? 'document-text' : 'document-outline'} size={24} />
      <View>
        <Text style={s.cardTitle}>{title}</Text>
        <Text style={s.meta}>{selected ? 'Đang chọn' : 'Có thể chọn'}</Text>
      </View>
    </Pressable>
  );
}

export function SavedJobsScreen() {
  return <Screen tab="saved"><Header title="Đã lưu" menu /><View style={s.row}><Chip label="Tất cả" active /><Chip label="Remote" /><Chip label="Design" /></View>{jobs.map((item) => <JobCard key={item[0]} item={item} saved />)}</Screen>;
}

export function ProfileScreen() {
  return (
    <Screen tab="profile">
      <Header title="Hồ sơ" menu />
      <View style={s.profile}><View style={s.avatar}><Text style={s.avatarText}>MK</Text></View><Text style={s.bigTitle}>Minh Khang</Text><Text style={s.meta}>UI/UX Designer - TP. HCM</Text></View>
      <View style={s.stats}><Stat label="Ứng tuyển" value="12" /><Stat label="Đã lưu" value="8" /><Stat label="Hồ sơ" value="90%" /></View>
      <MenuRow icon="person-outline" label="Chỉnh sửa thông tin" path="/job-seeker/edit-profile" />
      <MenuRow icon="document-text-outline" label="CV của tôi" path="/job-seeker/cvs" />
      <MenuRow icon="briefcase-outline" label="Kinh nghiệm" path="/job-seeker/experience" />
      <MenuRow icon="sparkles-outline" label="Kỹ năng" path="/job-seeker/skills" />
      <MenuRow icon="folder-open-outline" label="Dự án" path="/job-seeker/projects" />
    </Screen>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return <View style={s.stat}><Text style={s.statValue}>{value}</Text><Text style={s.meta}>{label}</Text></View>;
}

export function EditProfileScreen() {
  return <Screen><Header title="Chỉnh sửa thông tin" /><View style={s.avatarLarge}><Text style={s.avatarText}>MK</Text></View><Field label="Họ và tên" placeholder="Minh Khang" /><Field label="Vị trí mong muốn" placeholder="UI/UX Designer" /><Field label="Địa điểm" placeholder="TP. HCM" /><Field label="Giới thiệu" placeholder="Mô tả ngắn về kinh nghiệm của bạn" multiline /><Button onPress={() => go('/job-seeker/profile')}>Lưu thay đổi</Button></Screen>;
}

export function ChooseCvScreen() {
  return <Screen><Header title="Chọn CV ứng tuyển" /><Section>CV của bạn</Section><Doc title="CV_UIUX_NguyenMinh.pdf" active /><Doc title="Portfolio_ProductDesign.pdf" /><Button ghost onPress={() => go('/job-seeker/upload-cv')}>Tải CV mới</Button><View style={s.action}><Button onPress={() => go('/job-seeker/apply-confirm')}>Tiếp tục</Button></View></Screen>;
}

export function ExperienceScreen() {
  return <Screen><Header title="Kinh nghiệm" /><Text style={s.meta}>2 kinh nghiệm làm việc</Text><View style={s.timeline}>{exp.map((x) => <Timeline key={x[0]} item={x} />)}</View><Button onPress={() => go('/job-seeker/add-experience')}>Thêm kinh nghiệm</Button></Screen>;
}

function Timeline({ item }: { item: string[] }) {
  return <View style={s.timelineItem}><View style={s.dot} /><View style={s.timelineText}><Text style={s.cardTitle}>{item[0]}</Text><Text style={s.meta}>{item[1]}</Text><Text style={s.meta}>{item[2]}</Text><Text style={s.body}>{item[3]}</Text></View></View>;
}

export function EditExperienceScreen() {
  return <Screen><Header title="Chỉnh sửa kinh nghiệm" /><ExperienceForm label="Lưu kinh nghiệm" /></Screen>;
}

export function AddExperienceScreen() {
  return <Screen><Header title="Thêm kinh nghiệm" /><ExperienceForm label="Thêm mới" /></Screen>;
}

function ExperienceForm({ label }: { label: string }) {
  return <View><Field label="Chức danh" placeholder="UX/UI Designer" /><Field label="Công ty" placeholder="Design Agency" /><Field label="Thời gian" placeholder="03/2025 - Hiện nay" /><Field label="Mô tả" placeholder="Mô tả trách nhiệm và thành tựu" multiline /><Button onPress={() => go('/job-seeker/experience')}>{label}</Button></View>;
}

export function SkillsScreen() {
  return <Screen><Header title="Kỹ năng" /><Section>Kỹ năng nổi bật</Section><View style={s.wrap}>{['Figma', 'Design System', 'User Research', 'Prototype', 'Wireframe', 'Usability Test'].map((x, i) => <Chip key={x} label={x} active={i < 2} />)}</View><View style={s.action}><Button onPress={() => go('/job-seeker/add-skill')}>Thêm kỹ năng</Button></View></Screen>;
}

export function AddSkillScreen() {
  return <Screen><Header title="Thêm kỹ năng" /><Field label="Tên kỹ năng" placeholder="Product Thinking" /><Field label="Mức độ" placeholder="Khá" /><Button onPress={() => go('/job-seeker/skills')}>Lưu kỹ năng</Button></Screen>;
}

export function ProjectsScreen() {
  return <Screen><Header title="Dự án" />{['Mobile App tuyển dụng', 'Website portfolio', 'Dashboard CRM'].map((x) => <View key={x} style={s.project}><Text style={s.cardTitle}>{x}</Text><Text style={s.body}>Vai trò: UI Designer - Thiết kế flow, prototype và handoff.</Text></View>)}<Button onPress={() => go('/job-seeker/add-project')}>Thêm dự án</Button></Screen>;
}

export function AddProjectScreen() {
  return <Screen><Header title="Thêm dự án" /><Field label="Tên dự án" placeholder="Mobile App tuyển dụng" /><Field label="Vai trò" placeholder="UI Designer" /><Field label="Mô tả" placeholder="Mô tả phạm vi và kết quả" multiline /><Button onPress={() => go('/job-seeker/projects')}>Lưu dự án</Button></Screen>;
}

export function MenuScreen() {
  return <Screen><Text style={s.menuTitle}>DevHunt</Text><Text style={s.body}>Menu người tìm việc</Text><MenuRow icon="briefcase-outline" label="Việc làm" path="/job-seeker" /><MenuRow icon="search-outline" label="Tìm kiếm việc làm" path="/job-seeker/search" /><MenuRow icon="bookmark-outline" label="Đã lưu việc" path="/job-seeker/saved" /><MenuRow icon="person-outline" label="Thông tin cá nhân" path="/job-seeker/profile" /><MenuRow icon="calendar-outline" label="Lịch trình" path="/job-seeker/schedule" /><MenuRow icon="chatbubbles-outline" label="Tin nhắn" path="/job-seeker/messages" /><MenuRow icon="mic-outline" label="Phỏng vấn AI" path="/job-seeker/ai-interview" /><MenuRow icon="settings-outline" label="Cài đặt" path="/job-seeker/settings/security" /></Screen>;
}

export function JobTypeScreen() {
  return <Screen><Header title="Loại công việc" /><View style={s.option}>{['Toàn thời gian', 'Bán thời gian', 'Thực tập', 'Freelance'].map((x, i) => <Chip key={x} label={x} active={i === 0} />)}</View><Button onPress={() => router.back()}>Xong</Button></Screen>;
}

export function ReviewApplicationScreen() {
  return <Screen><Header title="Xem lại đơn" /><Section>Công việc</Section><JobCard item={jobs[0]} /><Section>Hồ sơ gửi đi</Section><Doc title="CV_UIUX_NguyenMinh.pdf" active /><View style={s.project}><Text style={s.cardTitle}>Thư xin việc</Text><Text style={s.body}>Tôi quan tâm đến vị trí UI/UX Designer và có kinh nghiệm thiết kế mobile app, prototype, design system.</Text></View><Button onPress={() => go('/job-seeker/applications/success')}>Xác nhận ứng tuyển</Button></Screen>;
}

export function ApplicationSuccessScreen() {
  return <Screen><Header title="Ứng tuyển thành công" /><View style={s.successBox}><Ionicons color="#16A34A" name="checkmark-circle" size={72} /><Text style={s.bigTitle}>Hồ sơ đã được gửi</Text><Text style={[s.body, s.center]}>Nhà tuyển dụng đã nhận được hồ sơ của bạn. Bạn có thể theo dõi trạng thái trong mục ứng tuyển.</Text></View><Button onPress={() => go('/job-seeker/applications/status')}>Theo dõi trạng thái</Button><Button ghost onPress={() => go('/job-seeker')}>Về việc làm</Button></Screen>;
}

export function ApplicationStatusScreen() {
  return <Screen><Header title="Theo dõi trạng thái" /><Section>UI/UX Designer</Section>{['Đã gửi hồ sơ', 'Nhà tuyển dụng đã xem', 'Mời phỏng vấn', 'Chờ kết quả'].map((x, i) => <StatusStep key={x} title={x} active={i < 3} />)}<Button onPress={() => go('/job-seeker/messages/detail')}>Nhắn tin với nhà tuyển dụng</Button></Screen>;
}

function StatusStep({ title, active }: { title: string; active: boolean }) {
  return <View style={s.statusStep}><View style={[s.statusDot, active && s.statusDotActive]} /><Text style={[s.menuLabel, active && s.statusTextActive]}>{title}</Text></View>;
}

export function NotificationsScreen() {
  return <Screen><Header title="Thông báo" />{['Design Studio đã xem hồ sơ của bạn', 'Bạn có lời mời phỏng vấn mới', 'Có 6 việc làm UI/UX mới phù hợp', 'Nhắc lịch phỏng vấn lúc 09:30 ngày mai'].map((x, i) => <NotificationRow key={x} text={x} unread={i < 2} />)}</Screen>;
}

function NotificationRow({ text, unread }: { text: string; unread?: boolean }) {
  return <View style={[s.notice, unread && s.noticeUnread]}><Ionicons color={C.primary} name="notifications-outline" size={22} /><View style={s.grow}><Text style={s.cardTitle}>{text}</Text><Text style={s.meta}>Vừa xong</Text></View>{unread ? <View style={s.unreadDot} /> : null}</View>;
}

export function MessagesScreen() {
  return <Screen><Header title="Tin nhắn" />{['Design Studio', 'SaaS Việt', 'Fintech Lab'].map((x, i) => <Pressable key={x} onPress={() => go('/job-seeker/messages/detail')} style={s.messageRow}><View style={s.miniAvatar}><Text style={s.avatarText}>{x[0]}</Text></View><View style={s.grow}><Text style={s.cardTitle}>{x}</Text><Text style={s.meta}>{i === 0 ? 'Bạn có thể tham gia phỏng vấn vào thứ 5 không?' : 'Cảm ơn bạn đã ứng tuyển.'}</Text></View><Text style={s.meta}>09:{20 + i}</Text></Pressable>)}</Screen>;
}

export function MessageDetailScreen() {
  return <Screen><Header title="Design Studio" /><View style={s.chatOther}><Text style={s.body}>Chào Minh Khang, hồ sơ của bạn phù hợp với vị trí UI/UX Designer.</Text></View><View style={s.chatMe}><Text style={s.chatMeText}>Cảm ơn anh/chị. Em có thể trao đổi thêm trong tuần này.</Text></View><View style={s.chatOther}><Text style={s.body}>Bạn chọn lịch phỏng vấn trong ứng dụng nhé.</Text></View><View style={s.chatInput}><TextInput placeholder="Nhập tin nhắn..." placeholderTextColor="#94A3B8" style={s.grow} /><Ionicons color={C.primary} name="send" size={22} /></View></Screen>;
}

export function CompanyDetailScreen() {
  return <Screen><Header title="Chi tiết công ty" /><View style={s.centerCard}><View style={s.bigLogo}><Ionicons color={C.primary} name="business-outline" size={34} /></View><Text style={s.bigTitle}>Design Studio</Text><Text style={s.meta}>Product design agency - TP. HCM</Text></View><Section>Giới thiệu</Section><Text style={s.body}>Đội ngũ thiết kế sản phẩm số cho startup và doanh nghiệp, tập trung vào mobile app, SaaS và design system.</Text><Section>Việc đang tuyển</Section>{jobs.slice(0, 2).map((item) => <JobCard key={item[0]} item={item} />)}</Screen>;
}

export function MyCvsScreen() {
  return <Screen><Header title="CV của tôi" /><Doc title="CV_UIUX_NguyenMinh.pdf" active /><Doc title="Portfolio_ProductDesign.pdf" /><Doc title="CV_ProductDesigner_2026.pdf" /><Button onPress={() => go('/job-seeker/upload-cv')}>Tải CV mới</Button></Screen>;
}

export function UploadCvScreen() {
  return <Screen><Header title="Tải CV mới" /><View style={s.uploadBox}><Ionicons color={C.primary} name="cloud-upload-outline" size={48} /><Text style={s.cardTitle}>Chọn file CV</Text><Text style={[s.meta, s.center]}>Hỗ trợ PDF, DOCX. Dung lượng tối đa 5MB.</Text></View><Field label="Tên CV" placeholder="CV UI/UX Designer" /><Button onPress={() => go('/job-seeker/cvs')}>Lưu CV</Button></Screen>;
}

export function CoverLetterScreen() {
  return <Screen><Header title="Thư xin việc" /><Field label="Tiêu đề" placeholder="Ứng tuyển UI/UX Designer" /><Field label="Nội dung" placeholder="Viết thư giới thiệu ngắn..." multiline /><Button onPress={() => go('/job-seeker/apply-confirm')}>Lưu thư</Button></Screen>;
}

export function LanguageScreen() {
  return <Screen><Header title="Ngôn ngữ" />{['Tiếng Việt', 'English'].map((x, i) => <Pressable key={x} style={[s.menuRow, i === 0 && s.docActive]}><Ionicons color={C.primary} name={i === 0 ? 'radio-button-on' : 'radio-button-off'} size={22} /><Text style={s.menuLabel}>{x}</Text></Pressable>)}</Screen>;
}

export function SecurityScreen() {
  return <Screen><Header title="Bảo mật" /><MenuRow icon="lock-closed-outline" label="Đổi mật khẩu" path="/job-seeker/settings/change-password" /><ToggleRow label="Xác thực hai lớp" /><ToggleRow label="Đăng nhập bằng sinh trắc học" /><MenuRow icon="shield-checkmark-outline" label="Thiết bị đã đăng nhập" path="/job-seeker/settings/security" /></Screen>;
}

function ToggleRow({ label }: { label: string }) {
  const [on, setOn] = useState(false);
  return <Pressable onPress={() => setOn((v) => !v)} style={s.menuRow}><Ionicons color={C.primary} name="shield-outline" size={22} /><Text style={s.menuLabel}>{label}</Text><View style={[s.switch, on && s.switchOn]}><View style={[s.knob, on && s.knobOn]} /></View></Pressable>;
}

export function ChangePasswordScreen() {
  return <Screen><Header title="Đổi mật khẩu" /><Field label="Mật khẩu hiện tại" placeholder="Nhập mật khẩu hiện tại" /><Field label="Mật khẩu mới" placeholder="Nhập mật khẩu mới" /><Field label="Xác nhận mật khẩu" placeholder="Nhập lại mật khẩu mới" /><Button onPress={() => go('/job-seeker/settings/security')}>Cập nhật mật khẩu</Button></Screen>;
}

export function NotificationSettingsScreen() {
  return <Screen><Header title="Cài đặt thông báo" /><ToggleRow label="Thông báo ứng tuyển" /><ToggleRow label="Lời mời phỏng vấn" /><ToggleRow label="Việc làm phù hợp" /><ToggleRow label="Tin nhắn mới" /></Screen>;
}

export function HelpScreen() {
  return <Screen><Header title="Trợ giúp & Phản hồi" /><Section>Câu hỏi thường gặp</Section>{['Cách ứng tuyển việc làm?', 'Làm sao tải CV mới?', 'Cách đổi lịch phỏng vấn?'].map((x) => <MenuRow key={x} icon="help-circle-outline" label={x} path="/job-seeker/help" />)}<Section>Gửi phản hồi</Section><Field label="Nội dung" placeholder="Nhập phản hồi của bạn" multiline /><Button onPress={() => go('/job-seeker')}>Gửi phản hồi</Button></Screen>;
}

export function JobSeekerTermsScreen() {
  return <Screen><Header title="Điều khoản" /><View style={s.row}><Chip label="Dịch vụ" active /><Chip label="Riêng tư" /><Chip label="Cookie" /></View><Section>Điều khoản sử dụng</Section><Text style={s.body}>Người dùng cần cung cấp thông tin trung thực, tôn trọng quy trình tuyển dụng và không sử dụng nền tảng cho mục đích gây hại.</Text><Section>Quyền riêng tư</Section><Text style={s.body}>DevHunt dùng dữ liệu hồ sơ, ứng tuyển và tương tác để cá nhân hóa trải nghiệm tìm việc. Bạn có thể yêu cầu chỉnh sửa hoặc xóa dữ liệu.</Text><Button onPress={() => go('/job-seeker/profile')}>Tôi đã hiểu</Button></Screen>;
}

export function ScheduleScreen() {
  return <Screen><Header title="Lịch trình" /><View style={s.row}>{['T2', 'T3', 'T4', 'T5', 'T6'].map((x, i) => <Chip key={x} label={x} active={i === 2} />)}</View><Section>Hôm nay</Section><ScheduleCard title="Phỏng vấn UI/UX Designer" time="09:30 - 10:15" /><ScheduleCard title="Gửi bài test Product Designer" time="14:00" /><Button onPress={() => go('/job-seeker/schedule/empty')}>Xem ngày trống</Button></Screen>;
}

function ScheduleCard({ title, time }: { title: string; time: string }) {
  return <View style={s.project}><Text style={s.cardTitle}>{title}</Text><Text style={s.pay}>{time}</Text><Text style={s.meta}>Google Meet - Design Studio</Text></View>;
}

export function EmptyScheduleScreen() {
  return <Screen><Header title="Lịch trình" /><View style={s.soon}><Ionicons color={C.primary} name="calendar-clear-outline" size={54} /><Text style={s.bigTitle}>Lịch trình trống</Text><Text style={[s.body, s.center]}>Bạn chưa có lịch phỏng vấn hoặc deadline trong ngày này.</Text><Button onPress={() => go('/job-seeker/schedule')}>Quay lại lịch</Button></View></Screen>;
}

export function AiInterviewScreen() {
  return <Screen><Header title="Phỏng vấn AI" /><Section>Chọn CV để luyện tập</Section><Doc title="CV_UIUX_NguyenMinh.pdf" active /><Section>Chủ đề</Section><View style={s.wrap}>{['UI/UX', 'Product Thinking', 'Behavioral', 'English'].map((x, i) => <Chip key={x} label={x} active={i === 0} />)}</View><Section>Hình thức</Section><View style={s.row}><Button onPress={() => go('/job-seeker/ai-interview/chat')}>Chat AI</Button><Button ghost onPress={() => go('/job-seeker/ai-interview/voice')}>Giọng nói</Button></View></Screen>;
}

export function AiChatScreen() {
  return <Screen><Header title="Đoạn chat AI" /><View style={s.chatOther}><Text style={s.body}>Hãy giới thiệu ngắn về kinh nghiệm UI/UX của bạn.</Text></View><View style={s.chatMe}><Text style={s.chatMeText}>Tôi có kinh nghiệm thiết kế mobile app, prototype và phối hợp cùng team dev.</Text></View><View style={s.chatOther}><Text style={s.body}>Bạn đã xử lý feedback từ stakeholder như thế nào?</Text></View><View style={s.chatInput}><TextInput placeholder="Trả lời..." placeholderTextColor="#94A3B8" style={s.grow} /><Ionicons color={C.primary} name="send" size={22} /></View><Button onPress={() => go('/job-seeker/ai-interview/result')}>Kết thúc</Button></Screen>;
}

export function AiVoiceScreen() {
  return <Screen><Header title="Đối thoại AI" /><View style={s.soon}><View style={s.voiceCircle}><Ionicons color={C.card} name="mic" size={42} /></View><Text style={s.bigTitle}>Đang nghe câu trả lời</Text><Text style={[s.body, s.center]}>Mô phỏng phỏng vấn bằng giọng nói cho vị trí UI/UX Designer.</Text><Button onPress={() => go('/job-seeker/ai-interview/result')}>Xem kết quả</Button></View></Screen>;
}

export function AiResultScreen() {
  return <Screen><Header title="Kết quả" /><View style={s.centerCard}><Text style={s.score}>82</Text><Text style={s.bigTitle}>Khá tốt</Text><Text style={s.meta}>Điểm tổng quan phỏng vấn</Text></View><Section>Đánh giá chi tiết</Section><ScoreRow label="Nội dung trả lời" value="85%" /><ScoreRow label="Tư duy sản phẩm" value="78%" /><ScoreRow label="Giao tiếp" value="84%" /><View style={s.project}><Text style={s.cardTitle}>Gợi ý cải thiện</Text><Text style={s.body}>Bổ sung ví dụ định lượng và nêu rõ vai trò cá nhân trong từng dự án.</Text></View><Button onPress={() => go('/job-seeker/ai-interview')}>Luyện lại</Button></Screen>;
}

function ScoreRow({ label, value }: { label: string; value: string }) {
  return <View style={s.scoreRow}><Text style={s.menuLabel}>{label}</Text><Text style={s.pay}>{value}</Text></View>;
}

export function ComingSoonScreen({ title }: { title: string }) {
  return <Screen><Header title={title} /><View style={s.soon}><Ionicons color={C.primary} name="construct-outline" size={46} /><Text style={s.bigTitle}>{title}</Text><Text style={[s.body, s.center]}>Route demo đã được tạo theo Bảng High-fi Người tìm việc 2. UI chi tiết sẽ được dựng ở bước sau.</Text><Button onPress={() => go('/job-seeker')}>Về việc làm</Button></View></Screen>;
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  phone: { flex: 1, width: '100%', backgroundColor: C.bg },
  scroll: { flexGrow: 1, paddingHorizontal: 21, paddingTop: 44, paddingBottom: 40 },
  scrollWithTabs: { paddingBottom: 104 },
  header: { minHeight: 40, marginBottom: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerTitle: { color: C.ink, fontSize: 18, fontWeight: '700', lineHeight: 24, textAlign: 'center' },
  iconButton: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', borderRadius: 8 },
  pressed: { opacity: 0.72 },
  hero: { padding: 18, borderRadius: 16, backgroundColor: C.primarySoft },
  heroTitle: { color: C.ink, fontSize: 20, fontWeight: '800', lineHeight: 26 },
  body: { color: C.text, fontSize: 13, lineHeight: 19 },
  search: { height: 50, marginTop: 16, paddingHorizontal: 16, borderWidth: 1, borderColor: C.line, borderRadius: 14, backgroundColor: C.card, flexDirection: 'row', alignItems: 'center', gap: 10 },
  searchText: { color: C.text, fontSize: 14 },
  searchLine: { flexDirection: 'row', gap: 10 },
  searchGrow: { flex: 1, marginTop: 0 },
  searchInput: { flex: 1, color: C.ink, fontSize: 14 },
  filter: { width: 74, height: 50, alignItems: 'center', justifyContent: 'center', borderRadius: 14, backgroundColor: C.primary },
  filterText: { color: C.card, fontSize: 14, fontWeight: '700' },
  row: { flexDirection: 'row', gap: 10, marginTop: 16, marginBottom: 22 },
  rowCenter: { flexDirection: 'row', justifyContent: 'center', gap: 10, marginTop: 14 },
  section: { marginTop: 20, marginBottom: 12, color: C.ink, fontSize: 16, fontWeight: '700', lineHeight: 22 },
  chip: { minWidth: 92, height: 36, paddingHorizontal: 14, alignItems: 'center', justifyContent: 'center', borderRadius: 18, borderWidth: 1, borderColor: C.line, backgroundColor: C.card },
  chipActive: { borderColor: C.primary, backgroundColor: C.primary },
  chipText: { color: C.text, fontSize: 13, fontWeight: '600' },
  chipTextActive: { color: C.card },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  option: { alignItems: 'flex-start', gap: 14 },
  history: { height: 42, marginBottom: 16, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 14, backgroundColor: C.card },
  readonly: { height: 52, paddingHorizontal: 18, justifyContent: 'center', borderRadius: 14, borderWidth: 1, borderColor: C.line, backgroundColor: C.card },
  count: { marginBottom: 14, color: C.text, fontSize: 16, fontWeight: '700' },
  jobCard: { minHeight: 96, marginBottom: 14, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 16, backgroundColor: C.card },
  logo: { width: 46, height: 46, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: C.primarySoft },
  grow: { flex: 1 },
  cardTitle: { color: C.ink, fontSize: 14, fontWeight: '700', lineHeight: 20 },
  meta: { marginTop: 4, color: C.muted, fontSize: 12, lineHeight: 16 },
  pay: { marginTop: 6, color: C.primary, fontSize: 12, fontWeight: '700', lineHeight: 16 },
  centerCard: { alignItems: 'center', gap: 8, paddingVertical: 22, borderRadius: 18, backgroundColor: C.card },
  bigLogo: { width: 68, height: 68, alignItems: 'center', justifyContent: 'center', borderRadius: 20, backgroundColor: C.primarySoft },
  bigTitle: { marginTop: 8, color: C.ink, fontSize: 20, fontWeight: '800', lineHeight: 26, textAlign: 'center' },
  button: { height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 14, backgroundColor: C.primary },
  buttonActive: { backgroundColor: '#0EA5E9' },
  ghostButton: { marginTop: 12, borderWidth: 1, borderColor: C.line, backgroundColor: C.card },
  ghostButtonActive: { borderColor: C.primary, backgroundColor: C.primarySoft },
  buttonText: { color: C.card, fontSize: 14, fontWeight: '700' },
  ghostButtonText: { color: C.text },
  buttonTextActive: { color: C.card },
  action: { marginTop: 28 },
  tabs: { position: 'absolute', left: 0, right: 0, bottom: 0, minHeight: 76, paddingTop: 10, paddingBottom: 10, flexDirection: 'row', justifyContent: 'space-around', borderTopWidth: 1, borderTopColor: C.line, backgroundColor: C.card },
  tab: { alignItems: 'center', gap: 4, minWidth: 80 },
  tabText: { color: '#94A3B8', fontSize: 11 },
  tabActive: { color: C.primary, fontWeight: '700' },
  profile: { alignItems: 'center', paddingVertical: 20 },
  avatar: { width: 80, height: 80, alignItems: 'center', justifyContent: 'center', borderRadius: 40, backgroundColor: C.soft },
  avatarLarge: { alignSelf: 'center', width: 96, height: 96, marginBottom: 24, alignItems: 'center', justifyContent: 'center', borderRadius: 48, backgroundColor: C.soft },
  avatarText: { color: C.primary, fontSize: 20, fontWeight: '800' },
  stats: { flexDirection: 'row', gap: 10, marginBottom: 18 },
  stat: { flex: 1, alignItems: 'center', paddingVertical: 12, borderRadius: 14, backgroundColor: C.card },
  statValue: { color: C.ink, fontSize: 18, fontWeight: '800' },
  menuRow: { minHeight: 54, marginBottom: 10, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 14, backgroundColor: C.card },
  menuLabel: { flex: 1, color: C.text, fontSize: 14, fontWeight: '600' },
  field: { gap: 7, marginBottom: 16 },
  label: { color: C.text, fontSize: 13, fontWeight: '700' },
  input: { minHeight: 48, paddingHorizontal: 14, borderWidth: 1, borderColor: C.line, borderRadius: 14, backgroundColor: C.card, color: C.ink, fontSize: 14 },
  textarea: { minHeight: 108, paddingTop: 12, textAlignVertical: 'top' },
  doc: { minHeight: 68, marginBottom: 12, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderColor: C.line, borderRadius: 16, backgroundColor: C.card },
  docActive: { borderColor: C.primary, backgroundColor: C.primarySoft },
  timeline: { marginTop: 16 },
  timelineItem: { flexDirection: 'row', gap: 14, marginBottom: 24 },
  dot: { width: 12, height: 12, marginTop: 5, borderRadius: 6, backgroundColor: C.primary },
  timelineText: { flex: 1, paddingBottom: 18, borderBottomWidth: 1, borderBottomColor: C.line },
  project: { marginBottom: 14, padding: 16, borderRadius: 16, backgroundColor: C.card },
  menuTitle: { marginTop: 12, marginBottom: 6, color: C.ink, fontSize: 28, fontWeight: '800' },
  soon: { minHeight: 520, alignItems: 'center', justifyContent: 'center', gap: 16 },
  successBox: { minHeight: 360, alignItems: 'center', justifyContent: 'center', gap: 14, paddingHorizontal: 18 },
  statusStep: { minHeight: 56, marginBottom: 10, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 14, backgroundColor: C.card },
  statusDot: { width: 14, height: 14, borderRadius: 7, backgroundColor: C.line },
  statusDotActive: { backgroundColor: '#16A34A' },
  statusTextActive: { color: C.ink },
  notice: { minHeight: 70, marginBottom: 12, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 16, backgroundColor: C.card },
  noticeUnread: { backgroundColor: C.primarySoft },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: C.primary },
  messageRow: { minHeight: 72, marginBottom: 12, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 16, backgroundColor: C.card },
  miniAvatar: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 22, backgroundColor: C.primarySoft },
  chatOther: { alignSelf: 'flex-start', maxWidth: '78%', marginBottom: 14, padding: 14, borderRadius: 16, backgroundColor: C.card },
  chatMe: { alignSelf: 'flex-end', maxWidth: '78%', marginBottom: 14, padding: 14, borderRadius: 16, backgroundColor: C.primary },
  chatMeText: { color: C.card, fontSize: 13, lineHeight: 19 },
  chatInput: { minHeight: 48, marginTop: 18, marginBottom: 18, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1, borderColor: C.line, borderRadius: 24, backgroundColor: C.card },
  uploadBox: { minHeight: 190, marginBottom: 20, alignItems: 'center', justifyContent: 'center', gap: 10, borderWidth: 1, borderColor: C.line, borderStyle: 'dashed', borderRadius: 18, backgroundColor: C.card },
  switch: { width: 46, height: 26, padding: 3, borderRadius: 13, backgroundColor: C.line },
  switchOn: { backgroundColor: C.primary },
  knob: { width: 20, height: 20, borderRadius: 10, backgroundColor: C.card },
  knobOn: { transform: [{ translateX: 20 }] },
  voiceCircle: { width: 96, height: 96, alignItems: 'center', justifyContent: 'center', borderRadius: 48, backgroundColor: C.primary },
  score: { color: C.primary, fontSize: 54, fontWeight: '900', lineHeight: 62 },
  scoreRow: { minHeight: 48, marginBottom: 10, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderRadius: 14, backgroundColor: C.card },
  center: { textAlign: 'center' },
});
