import { Ionicons } from '@expo/vector-icons';
import { Href, router } from 'expo-router';
import { PropsWithChildren, ReactNode, useState } from 'react';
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

const exp = [
  ['UX/UI Designer', 'Design Agency - TP. HCM', 'Tháng 3/2025 - Hiện nay', 'Thiết kế 10+ dự án mobile app và tối ưu luồng người dùng cho hệ thống CRM.'],
  ['Thực tập sinh Thiết kế', 'Freelance Project', 'Tháng 01/2024 - Tháng 02/2025', 'Xây dựng bộ nhận diện thương hiệu và UI cơ bản cho cửa hàng địa phương.'],
];

function go(path: Href) {
  router.push(path);
}

function Screen({
  children,
  overlay,
  tab,
  scroll = true,
}: PropsWithChildren<{
  overlay?: ReactNode;
  tab?: 'jobs' | 'profile' | 'saved' | 'interview';
  scroll?: boolean;
}>) {
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.phone}>
        {scroll ? (
          <ScrollView
            bounces={false}
            contentContainerStyle={[s.scroll, tab && s.scrollWithTabs]}
            keyboardShouldPersistTaps="handled"
            persistentScrollbar
            scrollIndicatorInsets={{ right: 2 }}
            showsVerticalScrollIndicator>
            {children}
          </ScrollView>
        ) : (
          <View style={[s.staticContent, tab && s.staticContentWithTabs]}>{children}</View>
        )}
        {tab ? <Tabs active={tab} /> : null}
        {overlay}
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

function Header({
  title,
  menu = false,
  onMenuPress,
  spacious = false,
  compact = false,
}: {
  title: string;
  menu?: boolean;
  onMenuPress?: () => void;
  spacious?: boolean;
  compact?: boolean;
}) {
  function handleLeftPress() {
    if (!menu) {
      router.back();
      return;
    }

    if (onMenuPress) {
      onMenuPress();
      return;
    }

    go('/job-seeker/menu');
  }

  return (
    <View style={[s.header, spacious && s.headerSpacious, compact && s.headerCompact]}>
      <IconButton icon={menu ? 'menu-outline' : 'chevron-back'} onPress={handleLeftPress} />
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

function FeaturedJobCard({ item, views }: { item: string[]; views: string }) {
  return (
    <Pressable onPress={() => go('/job-seeker/detail')} style={({ pressed }) => [s.featuredJobCard, pressed && s.pressed]}>
      <View style={s.featuredJobTop}>
        <Text style={s.featuredJobTitle}>{item[0]}</Text>
        <View style={s.viewCount}>
          <Ionicons color={C.ink} name="eye" size={13} />
          <Text style={s.viewCountText}>{views}</Text>
        </View>
      </View>
      <Text style={s.featuredCompany}>Công ty {item[1]}</Text>
      <View style={s.featuredJobBottom}>
        <View style={s.locationPill}>
          <Ionicons color={C.text} name="location-sharp" size={10} />
          <Text style={s.locationText}>{item[2]}</Text>
        </View>
        <Text style={s.salaryText}>{item[3]}</Text>
      </View>
    </Pressable>
  );
}

function ResultJobCard({ item, action = 'Xem chi tiết' }: { item: string[]; action?: string }) {
  return (
    <Pressable onPress={() => go('/job-seeker/detail')} style={({ pressed }) => [s.resultJobCard, pressed && s.pressed]}>
      <Text style={s.resultJobTitle}>{item[0]}</Text>
      <Text style={s.resultMeta}>Công ty • Địa điểm</Text>
      <Text style={s.resultLink}>{action}</Text>
    </Pressable>
  );
}

function InfoField({ label, value }: { label: string; value: string }) {
  return (
    <View style={s.infoField}>
      <Text style={s.infoFieldLabel}>{label}</Text>
      <View style={s.infoFieldBox}>
        <Text style={s.infoFieldText}>{value}</Text>
      </View>
    </View>
  );
}

function DetailMetric({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return (
    <View style={s.detailMetric}>
      <Ionicons color={C.primary} name={icon} size={24} />
      <View>
        <Text style={s.metricLabel}>{label}</Text>
        <Text style={s.metricValue}>{value}</Text>
      </View>
    </View>
  );
}

function Tabs({ active }: { active: 'jobs' | 'profile' | 'saved' | 'interview' }) {
  const items: [typeof active, string, IconName, Href][] = [
    ['jobs', 'Việc làm', 'home', '/job-seeker'],
    ['profile', 'Hồ sơ', 'person', '/job-seeker/profile'],
    ['saved', 'Đã lưu', 'bookmark', '/job-seeker/saved'],
    ['interview', 'Phỏng vấn', 'sparkles', '/job-seeker/ai-interview'],
  ];
  return (
    <View style={s.tabs}>
      {items.map(([key, label, icon, path]) => (
        <Pressable key={key} onPress={() => go(path)} style={s.tab}>
          <Ionicons color={active === key ? C.ink : '#9CA3AF'} name={icon} size={20} />
          <Text style={[s.tabText, active === key && s.tabActive]}>{label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export function JobsScreen() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Screen overlay={<MenuOverlay visible={menuOpen} onClose={() => setMenuOpen(false)} />} tab="jobs">
      <Header title="Việc làm" menu spacious onMenuPress={() => setMenuOpen(true)} />
      <View style={s.jobsHero}>
        <Text style={s.heroPillTop}>Fresher today</Text>
        <Text style={s.heroPillBottom}>Dev tomorrow</Text>
        <Text style={s.heroCaption}>Khám phá những cơ hội phù hợp với khả năng{'\n'}và nguyện vọng của bạn</Text>
      </View>
      <View style={s.homeSearchLine}>
        <Pressable onPress={() => go('/job-seeker/search')} style={s.homeSearch}>
          <Ionicons color={C.primary} name="search-outline" size={18} />
          <Text style={s.homeSearchText}>Tên công việc...</Text>
        </Pressable>
        <Pressable onPress={() => go('/job-seeker/filter')} style={({ pressed }) => [s.homeFilter, pressed && s.pressed]}>
          <Ionicons color={C.ink} name="options-outline" size={18} />
        </Pressable>
      </View>
      <Pressable onPress={() => go('/job-seeker/results')} style={({ pressed }) => [s.cvBanner, pressed && s.pressed]}>
        <Text style={s.cvBannerText}>Tìm việc phù hợp với CV và khả năng của bạn</Text>
        <View style={s.cvBannerIcon}>
          <Ionicons color={C.ink} name="sparkles" size={20} />
        </View>
      </Pressable>
      <View style={s.featuredHeader}>
        <Text style={s.featuredTitle}>Công việc nổi bật</Text>
        <Pressable onPress={() => go('/job-seeker/results')} hitSlop={10}>
          <Text style={s.seeAll}>{'Xem tất cả ->'}</Text>
        </Pressable>
      </View>
      <FeaturedJobCard item={['Java Developer', 'TNHH Hòa Bảo', 'TP. Đà Nẵng', '20 triệu - 40 triệu']} views="15" />
      <FeaturedJobCard item={['Database Developer', 'TNHH Phúc Khánh', 'Khánh Hòa', '80 triệu - 100 triệu']} views="170" />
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
  return (
    <Screen>
      <Header title="Kết quả tìm kiếm" compact />
      <Text style={s.resultCount}>45 kết quả phù hợp</Text>
      {[
        ['Java Developer', 'Công ty', 'Địa điểm'],
        ['Product Designer', 'Công ty', 'Địa điểm'],
        ['UX/UI Designer', 'Công ty', 'Địa điểm'],
        ['UX Researcher', 'Công ty', 'Địa điểm'],
      ].map((item) => (
        <ResultJobCard key={item[0]} item={item} />
      ))}
    </Screen>
  );
}

export function JobDetailScreen() {
  return (
    <Screen>
      <Header title="Chi tiết công việc" compact />
      <View style={s.detailIntro}>
        <Text style={s.detailTitle}>Java Developer</Text>
        <Text style={s.detailCompany}>Công ty TNHH Hoài Bão</Text>
        <View style={s.detailStatusRow}>
          <View style={s.inlineStatus}><Ionicons color={C.ink} name="eye" size={14} /><Text style={s.inlineStatusText}>15 Lượt xem</Text></View>
          <View style={s.inlineStatus}><Ionicons color={C.primary} name="checkmark-circle" size={15} /><Text style={s.inlineStatusText}>Đang tuyển</Text></View>
        </View>
      </View>
      <View style={s.aiMatchCard}>
        <View>
          <Text style={s.aiLabel}>Đánh giá bởi AI</Text>
          <Text style={s.aiTitle}>Mức độ phù hợp với CV</Text>
        </View>
        <Text style={s.aiScore}>80%</Text>
      </View>
      <View style={s.detailGrid}>
        <DetailMetric icon="cash-outline" label="Mức lương" value="20 triệu - 40 triệu" />
        <DetailMetric icon="location-outline" label="Địa điểm" value="TP. Hồ Chí Minh" />
        <DetailMetric icon="calendar-outline" label="Hạn chót đăng ký" value="16/06/2026" />
      </View>
      <Section>Mô tả công việc</Section>
      <Text style={s.body}>Tham gia phát triển, bảo trì và nâng cấp các hệ thống backend sử dụng Java. Xây dựng RESTful API phục vụ web/mobile application và làm việc với cơ sở dữ liệu MySQL/PostgreSQL.</Text>
      <Section>Yêu cầu công việc</Section>
      <Text style={s.body}>Tốt nghiệp ngành Công nghệ Thông tin hoặc liên quan. Nắm vững Java Core, OOP; có kinh nghiệm Spring Boot hoặc Spring MVC là lợi thế.</Text>
      <Section>Thông tin bổ sung</Section>
      <Text style={s.body}>Ưu tiên ứng viên có tinh thần học hỏi, làm việc nhóm tốt và sẵn sàng tham gia các dự án sản phẩm dài hạn.</Text>
      <View style={s.action}><Button onPress={() => go('/job-seeker/choose-cv')}>Ứng tuyển ngay</Button></View>
    </Screen>
  );
}

export function ApplyConfirmScreen() {
  return (
    <Screen>
      <Header title="Xác nhận ứng tuyển" compact />
      <View style={s.applyJobCard}>
        <View style={s.logo}><Ionicons color={C.primary} name="code-slash-outline" size={22} /></View>
        <View>
          <Text style={s.cardTitle}>Java Developer</Text>
          <Text style={s.meta}>Công ty TNHH Hoài Bão</Text>
        </View>
      </View>
      <View style={s.reviewCard}>
        <Text style={s.reviewTitle}>AI REVIEW</Text>
        <Text style={s.reviewScore}>Độ phù hợp của hồ sơ: 70%</Text>
        <Text style={s.reviewText}>Hồ sơ của bạn thể hiện mức trung bình về Java Core. Hãy bổ sung chứng chỉ tiếng Anh hoặc dự án backend để tăng tỉ lệ đậu.</Text>
      </View>
      <Section>KIỂM TRA THÔNG TIN CỦA BẠN</Section>
      <InfoField label="Email liên hệ" value="duongminhkhang@gmail.com" />
      <InfoField label="Số điện thoại" value="0965445376" />
      <InfoField label="Địa chỉ" value="TP. Hồ Chí Minh" />
      <Section>CV ứng tuyển</Section>
      <Doc title="CV_DuongMinhKhang.pdf" active />
      <Field label="Lời nhắn của bản thân" placeholder="Tại sao bạn phù hợp với vị trí này?" multiline />
      <Button onPress={() => go('/job-seeker/applications/success')}>Xác nhận</Button>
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
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Screen overlay={<MenuOverlay visible={menuOpen} onClose={() => setMenuOpen(false)} />} tab="saved">
      <Header title="Đã lưu" menu onMenuPress={() => setMenuOpen(true)} />
      <Text style={s.savedTitle}>Đơn ứng tuyển đã lưu</Text>
      {[
        ['UI/UX Designer'],
        ['Product Designer'],
        ['UI/UX Designer'],
        ['Java Developer'],
      ].map((item, index) => (
        <ResultJobCard key={`${item[0]}-${index}`} item={item} action="Bỏ lưu" />
      ))}
    </Screen>
  );
}

export function ProfileScreen() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Screen overlay={<MenuOverlay visible={menuOpen} onClose={() => setMenuOpen(false)} />} tab="profile">
      <Header title="Hồ sơ" menu onMenuPress={() => setMenuOpen(true)} />
      <View style={s.profileHero}>
        <View style={s.profileAvatar}>
          <Text style={s.profileAvatarText}>MK</Text>
        </View>
        <Text style={s.profileName}>Dương Minh Khang</Text>
        <View style={s.profileInline}>
          <Ionicons color={C.text} name="briefcase-outline" size={20} />
          <Text style={s.profileMeta}>Chức danh: UX/UI Design</Text>
        </View>
        <View style={s.profileInline}>
          <Ionicons color={C.text} name="location-outline" size={20} />
          <Text style={s.profileMeta}>Địa điểm: TP. Hồ Chí Minh</Text>
        </View>
      </View>
      <View style={s.stats}><Stat label="Năm kinh nghiệm" value="2+" /><Stat label="Kỹ năng" value="2" /><Stat label="Công ty" value="1" /></View>
      <View style={s.profileCard}>
        <View style={s.profileInfoRow}><Text style={s.profileCardTitle}>Thông tin liên hệ</Text><Text style={s.profileInfoValue} /></View>
        <View style={s.profileInfoRow}><Text style={s.profileInfoLabel}>Email</Text><Text style={s.profileInfoValue}>duongmkhang@gmail.com</Text></View>
        <View style={s.profileInfoRow}><Text style={s.profileInfoLabel}>Số Điện Thoại</Text><Text style={s.profileInfoValue}>0945667897</Text></View>
        <View style={s.profileInfoRow}><Text style={s.profileInfoLabel}>Địa Chỉ</Text><Text style={s.profileInfoValue}>TP. Hồ Chí Minh</Text></View>
      </View>
      <View style={s.profileCardSmall}>
        <Text style={s.profileCardTitle}>Giới thiệu</Text>
        <Text style={s.body}>Là một nhà thiết kế chăm chỉ và nhiệt huyết, yêu thích thiết kế sản phẩm số có tính ứng dụng cao.</Text>
      </View>
      <View style={s.profileCard}>
        <Text style={s.profileCardTitle}>Tìm kiếm công việc</Text>
        <View style={s.profileInfoRow}><Text style={s.profileInfoLabel}>Loại công việc</Text><Pressable onPress={() => go('/job-seeker/job-type')}><Text style={s.profileInfoValue}>Full time</Text></Pressable></View>
        <View style={s.profileInfoRow}><Text style={s.profileInfoLabel}>Địa điểm mong muốn</Text><Text style={s.profileInfoValue}>TP.Hồ Chí Minh</Text></View>
      </View>
      <View style={s.profileCard}>
        <Text style={s.profileCardTitle}>Học vấn</Text>
        <Text style={s.profileStrong}>Đại học Kinh tế TP.Hồ Chí Minh</Text>
        <Text style={s.body}>Cử nhân - Ngành Thiết kế Đồ hoạ</Text>
        <Text style={s.body}>Tháng 09/2022 - Tháng 07/2026</Text>
      </View>
      <View style={s.profileCvCard}>
        <Text style={s.profileCardTitle}>CV ứng tuyển</Text>
        <View style={s.profileCvRow}>
          <Ionicons color={C.primary} name="document-text-outline" size={29} />
          <View style={s.grow}>
            <Text style={s.cardTitle}>CV_DuongMinhKhang.pdf</Text>
            <Text style={s.meta}>Cập nhật 1 ngày trước</Text>
          </View>
          <Pressable onPress={() => go('/job-seeker/choose-cv')} hitSlop={10}>
            <Text style={s.profileChangeCv}>Đổi CV</Text>
          </Pressable>
        </View>
      </View>
      <Button onPress={() => go('/job-seeker/edit-profile')}>Chỉnh sửa hồ sơ</Button>
    </Screen>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return <View style={s.stat}><Text style={s.statValue}>{value}</Text><Text style={s.statLabel}>{label}</Text></View>;
}

export function EditProfileScreen() {
  return <Screen><Header title="Chỉnh sửa thông tin" compact /><View style={s.avatarLarge}><Text style={s.avatarText}>MK</Text></View><Field label="Họ và tên" placeholder="Dương Minh Khang" /><Field label="Chức danh" placeholder="UX/UI Design" /><Field label="Địa điểm" placeholder="TP. Hồ Chí Minh" /><Field label="Email" placeholder="duongminhkhang@gmail.com" /><Field label="Số điện thoại" placeholder="0965445376" /><Field label="Giới thiệu" placeholder="Mô tả ngắn về kinh nghiệm của bạn" multiline /><Button onPress={() => go('/job-seeker/profile')}>Lưu thay đổi</Button></Screen>;
}

export function ChooseCvScreen() {
  return <Screen><Header title="Chọn CV ứng tuyển" compact /><Section>CV đã tải lên</Section><Doc title="CV_DuongMinhKhang.pdf" active /><Doc title="Portfolio_ProductDesign.pdf" /><Doc title="CV_ProductDesigner_2026.pdf" /><Button ghost onPress={() => go('/job-seeker/upload-cv')}>Tải CV mới</Button><View style={s.action}><Button onPress={() => go('/job-seeker/apply-confirm')}>Tiếp tục</Button></View></Screen>;
}

export function ExperienceScreen() {
  return <Screen><Header title="Kinh nghiệm" compact /><Text style={s.resultCount}>2 kinh nghiệm làm việc</Text><View style={s.timeline}>{exp.map((x) => <Timeline key={x[0]} item={x} />)}</View><Button onPress={() => go('/job-seeker/add-experience')}>Thêm kinh nghiệm</Button></Screen>;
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
  return <Screen><Header title="Kỹ năng" compact /><Section>Kỹ năng nổi bật</Section><View style={s.skillGrid}>{['Figma', 'Design System', 'User Research', 'Prototype', 'Wireframe', 'Usability Test'].map((x, i) => <Chip key={x} label={x} active={i < 2} />)}</View><Section>Nhóm kỹ năng</Section><View style={s.project}><Text style={s.cardTitle}>Thiết kế sản phẩm</Text><Text style={s.body}>User flow, wireframe, prototype, handoff và design system.</Text></View><View style={s.action}><Button onPress={() => go('/job-seeker/add-skill')}>Thêm kỹ năng</Button></View></Screen>;
}

export function AddSkillScreen() {
  return <Screen><Header title="Thêm kỹ năng" /><Field label="Tên kỹ năng" placeholder="Product Thinking" /><Field label="Mức độ" placeholder="Khá" /><Button onPress={() => go('/job-seeker/skills')}>Lưu kỹ năng</Button></Screen>;
}

export function ProjectsScreen() {
  return <Screen><Header title="Dự án" compact />{['Mobile App tuyển dụng', 'Website portfolio', 'Dashboard CRM'].map((x) => <View key={x} style={s.project}><Text style={s.cardTitle}>{x}</Text><Text style={s.meta}>Vai trò: UI Designer</Text><Text style={s.body}>Thiết kế flow, prototype, handoff và phối hợp với developer để hoàn thiện sản phẩm.</Text></View>)}<Button onPress={() => go('/job-seeker/add-project')}>Thêm dự án</Button></Screen>;
}

export function AddProjectScreen() {
  return <Screen><Header title="Thêm dự án" /><Field label="Tên dự án" placeholder="Mobile App tuyển dụng" /><Field label="Vai trò" placeholder="UI Designer" /><Field label="Mô tả" placeholder="Mô tả phạm vi và kết quả" multiline /><Button onPress={() => go('/job-seeker/projects')}>Lưu dự án</Button></Screen>;
}

export function MenuScreen() {
  return (
    <Screen scroll={false}>
      <View style={s.drawer}>
        <DrawerContent />
      </View>
    </Screen>
  );
}

function MenuOverlay({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  if (!visible) {
    return null;
  }

  return (
    <View style={s.menuOverlay}>
      <Pressable accessibilityRole="button" onPress={onClose} style={s.menuBackdrop} />
      <View style={s.drawer}>
        <DrawerContent />
      </View>
    </View>
  );
}

function DrawerContent() {
  return (
    <View style={s.drawerPanel}>
      <View style={s.drawerProfile}>
        <View style={s.drawerAvatar}>
          <Text style={s.drawerAvatarText}>MK</Text>
        </View>
        <Text style={s.drawerName}>Dương Minh Khang</Text>
      </View>

      <View style={s.drawerDivider} />

      <View style={s.drawerItems}>
        <DrawerItem icon="chatbubble-ellipses-outline" label="Tin nhắn" path="/job-seeker/messages" active />
        <DrawerItem icon="mail-outline" label="Thư xin việc" path="/job-seeker/cover-letter" />
        <DrawerItem icon="document-text-outline" label="CV của tôi" path="/job-seeker/cvs" />
        <DrawerItem icon="language-outline" label="Ngôn ngữ" path="/job-seeker/settings/language" />
        <DrawerItem icon="lock-closed-outline" label="Bảo mật" path="/job-seeker/settings/security" />
        <DrawerItem icon="help-buoy-outline" label="Trợ giúp & Hỗ trợ" path="/job-seeker/help" />
        <DrawerItem icon="shield-checkmark-outline" label="Điều khoản & chính sách" path="/job-seeker/legal/terms" />
        <DrawerItem icon="settings-outline" label="Cài đặt" path="/job-seeker/settings/notifications" />
      </View>

      <View style={s.drawerFooterDivider} />
      <Pressable onPress={() => go('/authentication/login')} style={({ pressed }) => [s.logoutRow, pressed && s.pressed]}>
        <Ionicons color="#EF4444" name="log-out-outline" size={24} />
        <Text style={s.logoutText}>Đăng xuất</Text>
      </Pressable>
    </View>
  );
}

function DrawerItem({
  icon,
  label,
  path,
  active = false,
}: {
  icon: IconName;
  label: string;
  path: Href;
  active?: boolean;
}) {
  return (
    <Pressable
      onPress={() => go(path)}
      style={({ pressed }) => [s.drawerItem, active && s.drawerItemActive, pressed && s.pressed]}>
      <Ionicons color={active ? C.primary : C.text} name={icon} size={22} />
      <Text numberOfLines={1} style={[s.drawerItemText, active && s.drawerItemTextActive]}>{label}</Text>
    </Pressable>
  );
}

export function JobTypeScreen() {
  return <Screen><Header title="Loại công việc" /><View style={s.option}>{['Toàn thời gian', 'Bán thời gian', 'Thực tập', 'Freelance'].map((x, i) => <Chip key={x} label={x} active={i === 0} />)}</View><Button onPress={() => router.back()}>Xong</Button></Screen>;
}

export function ReviewApplicationScreen() {
  return <Screen><Header title="Xem lại đơn" compact /><Section>Công việc</Section><ResultJobCard item={['Java Developer']} /><Section>Hồ sơ gửi đi</Section><Doc title="CV_DuongMinhKhang.pdf" active /><View style={s.project}><Text style={s.cardTitle}>Thư xin việc</Text><Text style={s.body}>Tôi quan tâm đến vị trí Java Developer và có kinh nghiệm học tập, thực hành backend Java, REST API.</Text></View><Button onPress={() => go('/job-seeker/applications/success')}>Xác nhận ứng tuyển</Button></Screen>;
}

export function ApplicationSuccessScreen() {
  return <Screen><Header title="Ứng tuyển thành công" compact /><View style={s.successBox}><Ionicons color="#16A34A" name="checkmark-circle" size={78} /><Text style={s.bigTitle}>Hồ sơ đã được gửi</Text><Text style={[s.body, s.center]}>Nhà tuyển dụng đã nhận được hồ sơ của bạn. Bạn có thể theo dõi trạng thái trong mục ứng tuyển.</Text></View><Button onPress={() => go('/job-seeker/applications/status')}>Theo dõi trạng thái</Button><Button ghost onPress={() => go('/job-seeker')}>Về việc làm</Button></Screen>;
}

export function ApplicationStatusScreen() {
  return (
    <Screen>
      <Header title="Theo dõi trạng thái" compact />
      <Text style={s.pageLead}>Tình trạng đơn ứng tuyển</Text>
      {[
        ['Nộp hồ sơ', 'Cập nhật: 12/04/2026', 'Thành công'],
        ['Xem hồ sơ', 'Cập nhật: 12/04/2026', 'Đang chờ'],
        ['Mời phỏng vấn', 'Cập nhật: 12/04/2026', 'Đang chờ'],
      ].map((item, index) => (
        <StatusStep key={item[0]} title={item[0]} date={item[1]} badge={item[2]} done={index === 0} />
      ))}
    </Screen>
  );
}

function StatusStep({ title, date, badge, done }: { title: string; date: string; badge: string; done?: boolean }) {
  return (
    <View style={s.applicationStatusCard}>
      <View>
        <Text style={s.applicationStatusTitle}>{title}</Text>
        <Text style={s.applicationStatusDate}>{date}</Text>
      </View>
      <View style={[s.statusBadge, done && s.statusBadgeDone]}>
        <Text style={[s.statusBadgeText, done && s.statusBadgeDoneText]}>{badge}</Text>
      </View>
    </View>
  );
}

export function NotificationsScreen() {
  return (
    <Screen>
      <Header title="Thông báo" compact />
      <Text style={s.pageLead}>Thông báo cho bạn</Text>
      {[
        ['Hồ sơ của bạn đã được xem', '2 giờ trước'],
        ['Có việc làm mới phù hợp', '2 giờ trước'],
        ['Hồ sơ của bạn đã ứng tuyển thành công', '3 giờ trước'],
        ['Tham gia ứng tuyển ngay !', '4 giờ trước'],
        ['Nhận trợ giúp từ AI', '5 giờ trước'],
      ].map((item) => (
        <NotificationRow key={item[0]} text={item[0]} time={item[1]} />
      ))}
    </Screen>
  );
}

function NotificationRow({ text, time }: { text: string; time: string }) {
  return <View style={s.notificationCard}><Text style={s.notificationTitle}>{text}</Text><Text style={s.notificationTime}>{time}</Text></View>;
}

export function MessagesScreen() {
  return (
    <Screen>
      <Header title="Tin nhắn" compact />
      <Text style={s.pageLead}>Tin nhắn cho bạn</Text>
      {[
        ['Công ty A', 'Chúng tôi rất xin lỗi.'],
        ['Công ty TNHH Bão', 'Chúc mừng bạn vượt qua vòng hồ sơ'],
        ['Công ty A', 'Chào bạn'],
        ['Công ty C', 'Chúng tôi rất vui khi làm việc với bạn'],
      ].map((item, index) => (
        <Pressable key={`${item[0]}-${index}`} onPress={() => go('/job-seeker/messages/detail')} style={({ pressed }) => [s.inboxCard, pressed && s.pressed]}>
          <View style={s.inboxAvatar}><Text style={s.inboxAvatarText}>{item[0].slice(-1)}</Text></View>
          <View style={s.grow}>
            <Text style={s.inboxTitle}>{item[0]}</Text>
            <Text style={s.inboxPreview}>{item[1]}</Text>
          </View>
        </Pressable>
      ))}
    </Screen>
  );
}

export function MessageDetailScreen() {
  return (
    <Screen scroll={false}>
      <View style={s.chatHeader}>
        <IconButton icon="chevron-back" onPress={() => router.back()} />
        <Pressable onPress={() => go('/job-seeker/company')} style={s.chatCompanyAvatar}>
          <Text style={s.chatCompanyInitial}>B</Text>
        </Pressable>
        <Pressable onPress={() => go('/job-seeker/company')} style={s.grow}>
          <Text style={s.chatHeaderTitle}>Công ty TNHH Bão</Text>
          <View style={s.chatOnlineRow}><View style={s.onlineDot} /><Text style={s.chatOnlineText}>Đang hoạt động</Text></View>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={s.chatContent} keyboardShouldPersistTaps="handled">
        <Text style={s.chatDate}>Hôm nay, 14:30</Text>
        <View style={s.chatBubbleRow}>
          <Pressable onPress={() => go('/job-seeker/company')} style={s.chatSmallAvatar}><Text style={s.chatSmallInitial}>B</Text></Pressable>
          <View style={s.chatBubbleOther}><Text style={s.chatBubbleText}>Chào Khang, chúc mừng bạn đã vượt qua vòng hồ sơ. Chúng tôi muốn mời bạn phỏng vấn vào sáng thứ 2 tuần tới.</Text></View>
        </View>
        <View style={[s.chatBubbleRow, s.chatBubbleRowMe]}>
          <View style={s.chatBubbleMe}><Text style={s.chatMeText}>Chào công ty, tôi đã nhận được thông tin. Tôi rất vui vì được tham gia vào buổi phỏng vấn của công ty, hẹn gặp lại.</Text></View>
          <View style={s.chatSmallAvatar}><Text style={s.chatSmallInitial}>M</Text></View>
        </View>
      </ScrollView>
      <View style={s.messageInputBar}>
        <Ionicons color={C.text} name="add" size={24} />
        <View style={s.messageInput}>
          <TextInput placeholder="Viết tin nhắn..." placeholderTextColor="#64748B" style={s.grow} />
        </View>
        <Pressable onPress={() => go('/job-seeker/messages/detail')} style={s.sendButton}>
          <Ionicons color={C.card} name="paper-plane" size={18} />
        </Pressable>
      </View>
    </Screen>
  );
}

export function CompanyDetailScreen() {
  return (
    <Screen>
      <View style={s.companyCover}>
        <IconButton icon="chevron-back" onPress={() => router.back()} />
      </View>
      <View style={s.companyHeader}>
        <View style={s.companyLogo}><Text style={s.companyLogoText}>B</Text></View>
        <Pressable onPress={() => go('/job-seeker/company')} style={s.companyShare}><Ionicons color={C.ink} name="share-social-outline" size={20} /></Pressable>
        <Text style={s.companyName}>Công ty TNHH Bão</Text>
        <Text style={s.companySub}>Giải pháp công nghệ & phần mềm</Text>
      </View>
      <View style={s.companyStats}>
        <Stat label="Quy mô" value="200 - 300" />
        <Stat label="Đánh giá" value="4.8" />
        <Stat label="Theo dõi" value="1.2K" />
      </View>
      <View style={s.companyTabs}><Text style={s.companyTabActive}>Giới thiệu</Text><Text style={s.companyTab}>Việc làm (12)</Text><Text style={s.companyTab}>Đánh giá</Text></View>
      <Section>Về chúng tôi</Section>
      <Text style={s.body}>Công ty B là đơn vị hàng đầu trong việc cung cấp các giải pháp chuyển đổi số cho doanh nghiệp tại Việt Nam. Chúng tôi xây dựng môi trường làm việc sáng tạo, nơi các tài năng trẻ được thử thách và phát triển tối đa tiềm năng.</Text>
      <View style={s.companyInfoCard}><Ionicons color={C.primary} name="location-outline" size={26} /><View><Text style={s.cardTitle}>Trụ sở chính</Text><Text style={s.meta}>Toà nhà DevHunt, Quận Liên Chiểu, Đà Nẵng</Text></View></View>
      <View style={s.companyInfoCard}><Ionicons color={C.primary} name="globe-outline" size={26} /><View><Text style={s.cardTitle}>Website</Text><Text style={s.meta}>www.DevHunt.com.vn</Text></View></View>
      <Button onPress={() => go('/job-seeker/company')}>Theo dõi công ty</Button>
    </Screen>
  );
}

export function MyCvsScreen() {
  return (
    <Screen>
      <Header title="CV của tôi" compact />
      <Text style={s.pageLead}>Danh sách CV</Text>
      <CvCard title="CV Thiết kế UI/UX" updated="Cập nhật gần nhất: 22/03/2025" />
      <CvCard title="CV Product Designer" updated="Cập nhật gần nhất: 12/01/2025" />
      <CvCard title="CV tổng hợp" updated="Cập nhật gần nhất: 12/04/2026" />
      <View style={s.cvUploadAction}><Button onPress={() => go('/job-seeker/upload-cv')}>Tải lên CV mới</Button></View>
    </Screen>
  );
}

function CvCard({ title, updated }: { title: string; updated: string }) {
  return (
    <View style={s.cvCard}>
      <Text style={s.cvCardTitle}>{title}</Text>
      <Text style={s.cvCardMeta}>{updated}</Text>
      <Pressable onPress={() => go('/job-seeker/upload-cv')} hitSlop={10}>
        <Text style={s.cvCardAction}>Xem / Sửa</Text>
      </Pressable>
    </View>
  );
}

export function UploadCvScreen() {
  return (
    <Screen>
      <Header title="Tải lên CV của bạn" compact />
      <Text style={s.uploadSubtitle}>Hãy chọn bản CV tốt nhất của bạn để tăng cơ hội tìm việc</Text>
      <Pressable onPress={() => go('/job-seeker/upload-cv')} style={({ pressed }) => [s.uploadHeroBox, pressed && s.pressed]}>
        <View style={s.uploadIconCircle}><Ionicons color={C.primary} name="cloud-upload-outline" size={24} /></View>
        <Text style={s.uploadHeroTitle}>Tải lên CV mới</Text>
        <Text style={s.uploadHeroMeta}>Hỗ trợ PDF, DOCX (tối đa 5MB)</Text>
        <View style={s.aiScanButton}><Text style={s.aiScanText}>Quét CV bằng AI</Text></View>
      </Pressable>
      <View style={s.cvStandardCard}>
        <Text style={s.cvStandardTitle}>Tiêu chuẩn CV tối ưu</Text>
        <View style={s.cvStandardRow}>
          <View style={s.cvStandardItem}><Ionicons color="#16A34A" name="checkmark-circle" size={24} /><Text style={s.cvStandardText}>Đọc được chữ</Text></View>
          <View style={s.cvStandardItem}><Ionicons color="#16A34A" name="checkmark-circle" size={24} /><Text style={s.cvStandardText}>Đúng định dạng</Text></View>
        </View>
      </View>
      <Text style={s.uploadSectionTitle}>CV đã tải lên</Text>
      <View style={s.uploadedCvCard}>
        <Text style={s.profileCardTitle}>CV ứng tuyển</Text>
        <View style={s.profileCvRow}>
          <Ionicons color={C.primary} name="document-text-outline" size={29} />
          <View style={s.grow}>
            <Text style={s.cardTitle}>CV_DuongMinhKhang.pdf</Text>
            <Text style={s.meta}>Đã tải lên: 15/04/2016</Text>
          </View>
          <Ionicons color="#EF4444" name="trash-outline" size={24} />
        </View>
      </View>
      <View style={s.uploadSaveAction}><Button onPress={() => go('/job-seeker/cvs')}>Lưu thay đổi</Button></View>
    </Screen>
  );
}

export function CoverLetterScreen() {
  return (
    <Screen>
      <Header title="Thư xin việc" compact />
      <Text style={s.coverTitle}>Thư xin việc</Text>
      <Text style={s.coverHelp}>Bạn hãy viết vài dòng giới thiệu ngắn gọn về bản thân.</Text>
      <TextInput
        multiline
        placeholder="Nhập nội dung thư xin việc..."
        placeholderTextColor="#64748B"
        style={s.coverTextarea}
        textAlignVertical="top"
      />
      <View style={s.coverAction}><Button onPress={() => go('/job-seeker/apply-confirm')}>Lưu thư</Button></View>
    </Screen>
  );
}

export function LanguageScreen() {
  const [selectedLanguage, setSelectedLanguage] = useState('VN');

  return (
    <Screen>
      <View style={s.languageHeader}>
        <IconButton icon="chevron-back" onPress={() => router.back()} />
        <Text numberOfLines={1} style={s.languageHeaderTitle}>Ngôn ngữ</Text>
        <View style={s.languageHeaderSpace} />
      </View>
      <View style={s.languageSearch}>
        <Ionicons color={C.primary} name="search-outline" size={18} />
        <TextInput placeholder="Tìm kiếm ngôn ngữ" placeholderTextColor="#64748B" style={s.languageSearchInput} />
      </View>
      <Text style={s.languageSection}>Gợi ý cho bạn</Text>
      <LanguageRow code="VN" label="Tiếng việt" selected={selectedLanguage === 'VN'} featured onPress={() => setSelectedLanguage('VN')} />
      <LanguageRow code="EN" label="English (US)" selected={selectedLanguage === 'EN'} featured onPress={() => setSelectedLanguage('EN')} />
      <Text style={s.languageSectionAll}>Tất cả ngôn ngữ</Text>
      {[
        ['FR', 'Français'],
        ['KR', '한국어'],
        ['JN', '日本語'],
        ['DE', 'Deutsch'],
        ['CN', '中文 (简体)'],
        ['IN', 'Bahasa'],
        ['TH', 'ภาษา'],
      ].map(([code, label]) => (
        <LanguageRow key={code} code={code} label={label} selected={selectedLanguage === code} onPress={() => setSelectedLanguage(code)} />
      ))}
      <View style={s.languageAction}><Button onPress={() => go('/job-seeker/profile')}>Áp dụng</Button></View>
    </Screen>
  );
}

function LanguageRow({ code, label, selected = false, featured = false, onPress }: { code: string; label: string; selected?: boolean; featured?: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [s.languageRow, featured && s.languageRowFeatured, selected && s.languageRowSelected, pressed && s.pressed]}>
      <Text style={s.languageCode}>{code}</Text>
      <Text style={s.languageLabel}>{label}</Text>
      {selected ? <Ionicons color={C.primary} name="checkmark" size={24} /> : null}
    </Pressable>
  );
}

export function SecurityScreen() {
  return (
    <Screen>
      <Header title="Bảo mật tài khoản" compact />
      <View style={s.securityStatusCard}>
        <Ionicons color={C.primary} name="shield-checkmark-outline" size={30} />
        <View>
          <Text style={s.securityTitle}>Trạng thái bảo mật</Text>
          <Text style={s.securitySub}>Tài khoản của bạn rất an toàn</Text>
        </View>
      </View>
      <Text style={s.securitySection}>Quyền truy cập</Text>
      <SecurityActionRow icon="key-outline" title="Đổi mật khẩu" subtitle="Cập nhật lần cuối: 12/01/2025" path="/job-seeker/settings/change-password" />
      <SecurityToggleRow icon="phone-portrait-outline" title="Xác thực 2 yếu tố (2FA)" subtitle="Tăng cường bảo mật qua mã SMS" initialOn />
      <Text style={s.securitySection}>Sinh trắc học</Text>
      <SecurityToggleRow icon="finger-print-outline" title="Mở khoá bằng Face ID" subtitle="Tăng cường bảo mật qua mã SMS" />
      <Text style={s.securitySection}>Thiết bị đang hoạt động</Text>
      <SecurityDeviceRow />
      <Button ghost onPress={() => go('/authentication/login')}>Đăng xuất khỏi tất cả các thiết bị</Button>
    </Screen>
  );
}

function SecurityActionRow({ icon, title, subtitle, path }: { icon: IconName; title: string; subtitle: string; path: Href }) {
  return (
    <Pressable onPress={() => go(path)} style={({ pressed }) => [s.securityRow, pressed && s.pressed]}>
      <Ionicons color={C.primary} name={icon} size={28} />
      <View style={s.grow}>
        <Text style={s.securityRowTitle}>{title}</Text>
        <Text style={s.securityRowSub}>{subtitle}</Text>
      </View>
      <Ionicons color={C.text} name="chevron-forward" size={18} />
    </Pressable>
  );
}

function SecurityToggleRow({ icon, title, subtitle, initialOn = false }: { icon: IconName; title: string; subtitle: string; initialOn?: boolean }) {
  const [on, setOn] = useState(initialOn);
  return (
    <Pressable onPress={() => setOn((value) => !value)} style={({ pressed }) => [s.securityRow, pressed && s.pressed]}>
      <Ionicons color={C.primary} name={icon} size={28} />
      <View style={s.grow}>
        <Text style={s.securityRowTitle}>{title}</Text>
        <Text style={s.securityRowSub}>{subtitle}</Text>
      </View>
      <View style={[s.miniSwitch, on && s.miniSwitchOn]}><View style={[s.miniKnob, on && s.miniKnobOn]} /></View>
    </Pressable>
  );
}

function SecurityDeviceRow() {
  return (
    <View style={s.securityRow}>
      <Ionicons color={C.primary} name="laptop-outline" size={28} />
      <View style={s.grow}>
        <Text style={s.securityRowTitle}>Iphone - Đà Nẵng</Text>
        <Text style={s.securityRowSub}>Đang hoạt động</Text>
      </View>
    </View>
  );
}

export function ChangePasswordScreen() {
  return (
    <Screen>
      <Header title="Đổi mật khẩu" compact />
      <View style={s.keyBadge}><Ionicons color={C.primary} name="key-outline" size={38} /></View>
      <PasswordField label="Mật khẩu hiện tại" placeholder="............" large />
      <PasswordField label="Mật khẩu mới" placeholder="Nhập mật khẩu mới..." />
      <Text style={s.helperText}>*Tối thiểu 8 ký tự bao gồm chữ và số</Text>
      <PasswordField label="Xác nhận mật khẩu mới" placeholder="Nhập lại mật khẩu mới..." />
      <Pressable onPress={() => go('/authentication/forgot-password')}>
        <Text style={s.forgotPasswordLink}>Quên mật khẩu ?</Text>
      </Pressable>
      <Button onPress={() => go('/job-seeker/settings/security')}>Cập nhật mật khẩu</Button>
    </Screen>
  );
}

export function NotificationSettingsScreen() {
  return (
    <Screen>
      <Header title="Cài đặt thông báo" compact />
      <View style={s.smartFilterCard}>
        <Ionicons color={C.primary} name="sparkles-outline" size={30} />
        <View style={s.grow}>
          <Text style={s.securityTitle}>AI Smart Filter</Text>
          <Text style={s.securitySub}>AI sẽ tự động lọc và chỉ gửi thông báo đẩy cho các công việc khớp trên 90% kỹ năng của bạn</Text>
        </View>
        <SettingsSwitch initialOn />
      </View>
      <Text style={s.securitySection}>Thông báo ứng dụng</Text>
      <SettingsToggleRow title="Việc làm mới phù hợp" subtitle="Thông báo khi có job phù hợp với bạn" initialOn />
      <SettingsToggleRow title="Tin nhắn & Phản hồi" subtitle="Nhận thông báo khi có HR nhắn tin" initialOn />
      <Text style={s.securitySection}>Kênh liên lạc khác</Text>
      <SettingsToggleRow title="Bản tin Email hàng tuần" subtitle="Tổng hợp các job tốt nhất trong tuần" />
      <SettingsToggleRow title="Thông báo qua SMS" subtitle="Chỉ dành cho các lịch hẹn phỏng vấn" />
      <Button onPress={() => go('/job-seeker/profile')}>Áp dụng</Button>
    </Screen>
  );
}

function PasswordField({ label, placeholder, large = false }: { label: string; placeholder: string; large?: boolean }) {
  return (
    <View style={s.passwordField}>
      <Text style={s.passwordLabel}>{label}</Text>
      <TextInput placeholder={placeholder} placeholderTextColor="#64748B" secureTextEntry style={[s.passwordInput, large && s.passwordInputLarge]} />
    </View>
  );
}

function SettingsToggleRow({ title, subtitle, initialOn = false }: { title: string; subtitle: string; initialOn?: boolean }) {
  return (
    <View style={s.settingsRow}>
      <View style={s.grow}>
        <Text style={s.securityRowTitle}>{title}</Text>
        <Text style={s.securityRowSub}>{subtitle}</Text>
      </View>
      <SettingsSwitch initialOn={initialOn} />
    </View>
  );
}

function SettingsSwitch({ initialOn = false }: { initialOn?: boolean }) {
  const [on, setOn] = useState(initialOn);
  return <Pressable onPress={() => setOn((value) => !value)} style={[s.miniSwitch, on && s.miniSwitchOn]}><View style={[s.miniKnob, on && s.miniKnobOn]} /></Pressable>;
}

export function HelpScreen() {
  return (
    <Screen>
      <Header title="Trợ giúp & Phản hồi" compact />
      <Text style={s.helpSectionTitle}>Chủ đề phổ biến</Text>
      <HelpTopic icon="shield-checkmark-outline" label="Vấn đề tài khoản & bảo mật" />
      <HelpTopic icon="person-outline" label="Hướng dẫn tạo và tải CV" />
      <HelpTopic icon="briefcase-outline" label="Quy trình ứng tuyển việc làm" />
      <Text style={s.helpSectionTitle}>Gửi phản hồi cho chúng tôi</Text>
      <Text style={s.helpLabel}>Loại vấn đề</Text>
      <TextInput placeholder="Nhập loại lỗi (Bug)..." placeholderTextColor="#64748B" style={s.helpInput} />
      <Text style={s.helpLabel}>Nội dung</Text>
      <TextInput multiline placeholder="Mô tả chi tiết vấn đề bạn gặp phải..." placeholderTextColor="#64748B" style={s.helpTextarea} textAlignVertical="top" />
      <View style={s.helpSubmitAction}><Button onPress={() => go('/job-seeker')}>Gửi phản hồi ngay</Button></View>
      <View style={s.helpContacts}>
        <Pressable style={s.helpContact}><Ionicons color={C.primary} name="call-outline" size={24} /><Text style={s.helpContactText}>HOTLINE</Text></Pressable>
        <Pressable style={s.helpContact}><Ionicons color={C.primary} name="mail-outline" size={24} /><Text style={s.helpContactText}>EMAIL</Text></Pressable>
      </View>
    </Screen>
  );
}

function HelpTopic({ icon, label }: { icon: IconName; label: string }) {
  return (
    <Pressable style={({ pressed }) => [s.helpTopic, pressed && s.pressed]}>
      <Ionicons color={C.primary} name={icon} size={28} />
      <Text style={s.helpTopicText}>{label}</Text>
      <Ionicons color={C.text} name="chevron-forward" size={18} />
    </Pressable>
  );
}

export function JobSeekerTermsScreen() {
  return (
    <Screen>
      <Header title="Điều khoản & Chính sách" compact />
      <TermsTabs active="terms" />
      <Text style={s.termsUpdated}>Cập nhật lần cuối: 15/04/2026</Text>
      <Text style={s.termsHeading}>Chấp nhận điều khoản</Text>
      <Text style={s.termsBody}>Bằng việc đăng ký tài khoản và sử dụng nền tảng tuyển dụng DevHunt, bạn đồng ý tuân thủ các điều khoản và điều kiện được nêu tại đây. Nếu bạn không đồng ý với bất kỳ phần nào, vui lòng ngừng sử dụng dịch vụ.</Text>
      <Text style={s.termsHeading}>Quyền và trách nhiệm</Text>
      <Text style={s.termsBody}>Người dùng có trách nhiệm cung cấp thông tin CV trung thực. DevHunt có quyền tạm khóa các tài khoản có dấu hiệu giả mạo hoặc vi phạm tiêu chuẩn cộng đồng.{'\n'}Không sử dụng công cụ tự động để quét dữ liệu.{'\n'}Không đăng tải nội dung gây thù ghét hoặc sai lệch.{'\n'}Bảo mật thông tin đăng nhập cá nhân.</Text>
      <Text style={s.termsHeading}>Giới hạn & Trách nhiệm</Text>
      <Text style={s.termsBody}>Chúng tôi nỗ lực kết nối nhà tuyển dụng và ứng viên nhưng không đảm bảo 100% việc làm thành công cho mọi đối tượng. Kết quả phụ thuộc vào năng lực và nhu cầu thị trường.</Text>
      <Button onPress={() => go('/job-seeker/profile')}>Tôi đã hiểu và đồng ý</Button>
    </Screen>
  );
}

export function JobSeekerPrivacyTermsScreen() {
  return (
    <Screen>
      <Header title="Điều khoản & Chính sách" compact />
      <TermsTabs active="privacy" />
      <View style={s.termsSecurityCard}>
        <Ionicons color={C.primary} name="shield-checkmark-outline" size={32} />
        <View style={s.grow}>
          <Text style={s.securityTitle}>Hệ thống bảo mật</Text>
          <Text style={s.securitySub}>Dữ liệu của bạn được mã hoá và bảo vệ bởi tiêu chuẩn DevHunt</Text>
        </View>
      </View>
      <Text style={s.termsUpdated}>Cập nhật lần cuối: 15/04/2026</Text>
      <Text style={s.termsHeading}>Dữ liệu chúng tôi thu thập</Text>
      <Text style={s.termsBody}>Chúng tôi thu thập thông tin bạn cung cấp trực tiếp như họ tên, email, CV và dữ liệu tương tác khi bạn tìm kiếm việc làm để cải thiện thuật toán gợi ý.</Text>
      <Text style={s.termsHeading}>Cách chúng tôi xử lý CV</Text>
      <Text style={s.termsBody}>{'CV của bạn chỉ hiển thị cho các nhà tuyển dụng khi bạn nhấn nút "Ứng tuyển" hoặc khi bạn bật chế độ "Cho phép tìm kiếm hồ sơ".'}</Text>
      <Text style={s.termsHeading}>Quyền kiểm soát cá nhân</Text>
      <Text style={s.termsBody}>Bạn có quyền xóa vĩnh viễn dữ liệu hoặc thu hồi quyền truy cập CV của bất kỳ nhà tuyển dụng nào bất cứ lúc nào trong phần Cài đặt.</Text>
      <Button onPress={() => go('/job-seeker/legal/terms-cookie')}>Tôi đã hiểu và đồng ý</Button>
    </Screen>
  );
}

export function JobSeekerCookieTermsScreen() {
  return (
    <Screen>
      <Header title="Điều khoản & Chính sách" compact />
      <TermsTabs active="cookie" />
      <Text style={s.cookieTitle}>Cookie là gì ?</Text>
      <Text style={s.termsBody}>Cookie là các tệp nhỏ được lưu trữ trên thiết bị của bạn để giúp DevHunt ghi nhớ sở thích tìm kiếm và tối ưu hóa trải nghiệm ứng dụng.</Text>
      <Text style={s.termsHeading}>Tuỳ chỉnh quyền riêng tư</Text>
      <CookieRow title="Cookie Thiết yếu" body="Cần thiết để duy trì phiên đăng nhập và bảo mật" initialOn />
      <CookieRow title="Cookie Trải nghiệm" body="Ghi nhớ ngôn ngữ, vị trí và các bộ lọc tìm kiếm của bạn" initialOn />
      <CookieRow title="Cookie Marketing" body="Gửi cho bạn các thông tin quảng cáo công việc qua SMS/email" />
      <Button onPress={() => go('/job-seeker/profile')}>Lưu tuỳ chọn</Button>
    </Screen>
  );
}

function TermsTabs({ active }: { active: 'terms' | 'privacy' | 'cookie' }) {
  return (
    <View style={s.termsTabs}>
      <Pressable onPress={() => go('/job-seeker/legal/terms')}><Text style={active === 'terms' ? s.termsTabActive : s.termsTab}>Điều khoản</Text></Pressable>
      <Pressable onPress={() => go('/job-seeker/legal/terms-privacy')}><Text style={active === 'privacy' ? s.termsTabActive : s.termsTab}>Bảo mật</Text></Pressable>
      <Pressable onPress={() => go('/job-seeker/legal/terms-cookie')}><Text style={active === 'cookie' ? s.termsTabActive : s.termsTab}>Cookie</Text></Pressable>
    </View>
  );
}

function CookieRow({ title, body, initialOn = false }: { title: string; body: string; initialOn?: boolean }) {
  const [on, setOn] = useState(initialOn);
  return (
    <Pressable onPress={() => setOn((value) => !value)} style={({ pressed }) => [s.cookieRow, pressed && s.pressed]}>
      <View style={s.grow}>
        <Text style={s.cookieRowTitle}>{title}</Text>
        <Text style={s.cookieRowBody}>{body}</Text>
      </View>
      <View style={[s.miniSwitch, on && s.miniSwitchOn]}><View style={[s.miniKnob, on && s.miniKnobOn]} /></View>
    </Pressable>
  );
}

export function ScheduleScreen() {
  return (
    <Screen>
      <Header title="Lịch trình" compact />
      <View style={s.scheduleHeader}><Text style={s.scheduleMonth}>Tháng 4, 2026</Text><View style={s.rowMini}><Ionicons color={C.text} name="chevron-back" size={18} /><Ionicons color={C.text} name="chevron-forward" size={18} /></View></View>
      <View style={s.weekRow}>{['CN\n13', 'T2\n14', 'T3\n15', 'T4\n16', 'T5\n17', 'T6\n17', 'T7\n18'].map((x, i) => <View key={x} style={[s.dayCell, i === 3 && s.dayCellActive]}><Text style={[s.dayText, i === 3 && s.dayTextActive]}>{x}</Text></View>)}</View>
      <Text style={s.scheduleTodayTitle}>Lịch trình hôm nay</Text>
      <ScheduleCard title="Phỏng vấn UX/UI Design" place="Công ty B - Tầng 5" time="09:00 AM" />
      <ScheduleCard title="Trao đổi công việc" place="HighLands Coffee" time="14:00\nPM" />
      <View style={s.scheduleAction}><Button onPress={() => go('/job-seeker/schedule/empty')}>Thêm lịch trình</Button></View>
    </Screen>
  );
}

function ScheduleCard({ title, place, time }: { title: string; place: string; time: string }) {
  return <View style={s.scheduleCard}><Text style={s.scheduleTime}>{time}</Text><View style={s.scheduleLine} /><View style={s.scheduleEvent}><Text style={s.scheduleEventTitle}>{title}</Text><View style={s.schedulePlaceRow}><View style={s.chatSmallAvatar}><Text style={s.chatSmallInitial}>B</Text></View><Text style={s.schedulePlace}>{place}</Text></View></View></View>;
}

export function EmptyScheduleScreen() {
  return <Screen><Header title="Lịch trình" /><View style={s.soon}><Ionicons color={C.primary} name="calendar-clear-outline" size={54} /><Text style={s.bigTitle}>Lịch trình trống</Text><Text style={[s.body, s.center]}>Bạn chưa có lịch phỏng vấn hoặc deadline trong ngày này.</Text><Button onPress={() => go('/job-seeker/schedule')}>Quay lại lịch</Button></View></Screen>;
}

export function AiInterviewScreen() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [interviewMode, setInterviewMode] = useState<'chat' | 'voice'>('chat');

  return (
    <Screen overlay={<MenuOverlay visible={menuOpen} onClose={() => setMenuOpen(false)} />} tab="interview">
      <Header title="Thiết lập phỏng vấn" menu onMenuPress={() => setMenuOpen(true)} />
      <Text style={s.aiSetupLead}>Chọn CV để ứng tuyển</Text>
      <View style={s.assistantCard}>
        <View style={s.assistantHeader}>
          <View style={s.assistantIcon}><Text style={s.assistantIconText}>DV</Text></View>
          <Text style={s.assistantTitle}>Trợ lý ảo DevHunt</Text>
        </View>
        <Text style={s.assistantMessage}>Chào Khang!{'\n'}Sẵn sàng luyện tập chưa? Tôi sẽ đóng vai nhà tuyển dụng để thử thách bạn. Bạn muốn luyện tập phỏng vấn cho vị trí nào hôm nay?</Text>
      </View>
      <Text style={s.aiFieldLabel}>Vị trí phỏng vấn</Text>
      <TextInput placeholder="Nhập tên vị trí..." placeholderTextColor="#64748B" style={s.aiPositionInput} />
      <AiOptionGroup title="Tính cách người phỏng vấn" options={['Thân thiện', 'Nghiêm khắc', 'Trực diện']} activeIndex={0} />
      <AiOptionGroup title="Chế độ câu hỏi" options={['Tổng quan', 'Chuyên môn', 'Hành vi']} activeIndex={1} />
      <AiOptionGroup title="Độ khó câu hỏi" options={['Cơ bản', 'Nâng cao', 'Stress']} activeIndex={0} />
      <Text style={s.aiFieldLabel}>Hình thức phỏng vấn</Text>
      <View style={s.aiModeRow}>
        <Pressable onPress={() => setInterviewMode('chat')} style={({ pressed }) => [s.aiModeCard, interviewMode === 'chat' && s.aiModeCardActive, pressed && s.pressed]}>
          <Ionicons color={interviewMode === 'chat' ? C.card : C.primary} name="chatbubbles-outline" size={25} />
          <Text style={[s.aiModeText, interviewMode === 'chat' && s.aiModeTextActive]}>Đoạn chat</Text>
        </Pressable>
        <Pressable onPress={() => setInterviewMode('voice')} style={({ pressed }) => [s.aiModeCard, interviewMode === 'voice' && s.aiModeCardActive, pressed && s.pressed]}>
          <Ionicons color={interviewMode === 'voice' ? C.card : C.primary} name="mic-outline" size={25} />
          <Text style={[s.aiModeText, interviewMode === 'voice' && s.aiModeTextActive]}>Đối thoại</Text>
        </Pressable>
      </View>
      <View style={s.aiStartAction}><Button onPress={() => go(interviewMode === 'chat' ? '/job-seeker/ai-interview/chat' : '/job-seeker/ai-interview/voice')}>Bắt đầu phỏng vấn</Button></View>
    </Screen>
  );
}

function AiOptionGroup({ title, options, activeIndex }: { title: string; options: string[]; activeIndex: number }) {
  return (
    <>
      <Text style={s.aiFieldLabel}>{title}</Text>
      <View style={s.aiChoiceRow}>{options.map((option, index) => <AiOptionPill key={option} label={option} active={index === activeIndex} />)}</View>
    </>
  );
}

function AiOptionPill({ label, active }: { label: string; active: boolean }) {
  const [selected, setSelected] = useState(active);

  return (
    <Pressable onPress={() => setSelected((value) => !value)} style={({ pressed }) => [s.aiChoicePill, selected && s.aiChoicePillActive, pressed && s.pressed]}>
      <Text style={[s.aiChoiceText, selected && s.aiChoiceTextActive]}>{label}</Text>
    </Pressable>
  );
}

export function AiChatScreen() {
  const [sentReply, setSentReply] = useState(false);
  const [draft, setDraft] = useState('');

  function handleSend() {
    setSentReply(true);
    setDraft('');
  }

  return (
    <Screen scroll={false}>
      <View style={s.aiSessionRoot}>
        <AiSessionHeader action="Kết thúc" progress={0.54} status="Đang hoạt động   Câu 5/10" onAction={() => go('/job-seeker/ai-interview/result')} />
        <ScrollView contentContainerStyle={s.aiChatContent} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <Text style={s.aiChatDate}>Hôm nay, 14:30</Text>
          <AiChatBubble text="Câu hỏi số 4: Hãy mô tả một dự án UI/UX bạn tự hào nhất và quy trình thiết kế bạn đã áp dụng" />
          <AiChatBubble mine text="Dạ vâng, dự án tôi tâm đắc nhất là app 'EcoHub' - nền tảng kết nối cộng đồng sống xanh. Quy trình tôi áp dụng..." />
          <AiChatBubble text="Câu hỏi số 5: Hãy mô tả một dự án sử dụng ngôn ngữ Java bạn từng làm công cụ bạn đã sử dụng" />
          {sentReply ? <AiChatBubble mine text="Tôi đã từng xây dựng API quản lý ứng tuyển bằng Java Spring Boot, sử dụng MySQL và JWT để bảo mật luồng đăng nhập." /> : null}
        </ScrollView>
        <View style={s.aiComposer}>
          <Pressable style={({ pressed }) => [s.aiComposerPlus, pressed && s.pressed]}>
            <Ionicons color={C.ink} name="add" size={25} />
          </Pressable>
          <TextInput
            onChangeText={setDraft}
            placeholder="Viết tin nhắn..."
            placeholderTextColor="#64748B"
            style={s.aiComposerInput}
            value={draft}
          />
          <Pressable onPress={handleSend} style={({ pressed }) => [s.aiSendButton, pressed && s.pressed]}>
            <Ionicons color={C.card} name="paper-plane" size={18} />
          </Pressable>
        </View>
      </View>
    </Screen>
  );
}

export function AiVoiceScreen() {
  const [micOn, setMicOn] = useState(true);
  const [speakerOn, setSpeakerOn] = useState(false);

  return (
    <Screen scroll={false}>
      <View style={s.aiSessionRoot}>
        <AiSessionHeader action="Huỷ" progress={0.19} status="Đang phỏng vấn    Câu 2/10" onAction={() => go('/job-seeker/ai-interview')} />
        <View style={s.aiVoiceStage}>
          <Text style={s.aiVoiceTitle}>Trợ lý ảo DevHunt đang nói</Text>
          <View style={s.aiVoiceAvatar}>
            <Text style={s.aiVoiceAvatarText}>AI</Text>
          </View>
          <View style={s.aiWaveRow}>{[
            [22, '#5ABADB'],
            [34, '#8BB4DA82'],
            [45, '#5ABADB9E'],
            [28, '#8BB4DA'],
            [62, '#93D0E673'],
            [33, '#93D0E6'],
            [41, '#8BB4DAA1'],
            [33, '#93D0E699'],
            [15, '#5ABADBA1'],
          ].map(([height, color], index) => <View key={`${height}-${index}`} style={[s.aiWaveBar, { backgroundColor: String(color), height: Number(height) }]} />)}</View>
          <Text style={s.aiVoiceQuestion}>“ Bạn hãy nêu 5 công cụ bạn thường dùng nhất để thiết kế UX/UI “</Text>
        </View>
        <View style={s.aiVoiceDock}>
          <Pressable onPress={() => go('/job-seeker/ai-interview/result')} style={({ pressed }) => [s.aiVoiceSideAction, pressed && s.pressed]}>
            <View style={s.aiVoiceSideCircle}><Ionicons color={C.ink} name="stop-circle-outline" size={30} /></View>
            <Text style={s.aiVoiceControlText}>Dừng AI</Text>
          </Pressable>
          <Pressable onPress={() => setMicOn((value) => !value)} style={({ pressed }) => [s.aiMicButton, !micOn && s.aiMicButtonOff, pressed && s.pressed]}>
            <Ionicons color={micOn ? C.ink : C.card} name={micOn ? 'mic' : 'mic-off'} size={34} />
          </Pressable>
          <Pressable onPress={() => setSpeakerOn((value) => !value)} style={({ pressed }) => [s.aiVoiceSideAction, pressed && s.pressed]}>
            <View style={[s.aiVoiceSideCircle, speakerOn && s.aiVoiceSideCircleActive]}><Ionicons color={speakerOn ? C.card : C.ink} name="volume-high-outline" size={30} /></View>
            <Text style={s.aiVoiceControlText}>Loa ngoài</Text>
          </Pressable>
        </View>
      </View>
    </Screen>
  );
}

function AiSessionHeader({ action, progress, status, onAction }: { action: string; progress: number; status: string; onAction: () => void }) {
  return (
    <View style={s.aiSessionHeader}>
      <IconButton icon="chevron-back" onPress={() => router.back()} />
      <View style={s.aiHeaderAvatar}><Text style={s.aiHeaderAvatarText}>DV</Text></View>
      <View style={s.aiHeaderInfo}>
        <Text style={s.aiHeaderTitle}>Trợ lý ảo DevHunt</Text>
        <View style={s.aiHeaderStatusRow}>
          <View style={s.aiStatusDot} />
          <Text style={s.aiHeaderStatus}>{status}</Text>
        </View>
      </View>
      <Pressable onPress={onAction} style={({ pressed }) => [s.aiEndAction, pressed && s.pressed]}>
        <Text style={s.aiEndText}>{action}</Text>
      </Pressable>
      <View style={s.aiProgressTrack}>
        <View style={[s.aiProgressFill, { width: `${Math.round(progress * 100)}%` }]} />
      </View>
    </View>
  );
}

function AiChatBubble({ mine = false, text }: { mine?: boolean; text: string }) {
  return (
    <View style={[s.aiChatBubbleRow, mine && s.aiChatBubbleRowMine]}>
      {!mine ? <View style={s.aiBubbleAvatar}><Text style={s.aiBubbleAvatarText}>AI</Text></View> : null}
      <View style={[s.aiChatBubble, mine && s.aiChatBubbleMine]}>
        <Text style={[s.aiChatBubbleText, mine && s.aiChatBubbleTextMine]}>{text}</Text>
      </View>
      {mine ? <View style={s.aiBubbleAvatar}><Text style={s.aiBubbleAvatarText}>MK</Text></View> : null}
    </View>
  );
}

export function AiResultScreen() {
  return (
    <Screen>
      <View style={s.resultHeader}>
        <IconButton icon="chevron-back" onPress={() => router.back()} />
        <Text style={s.resultHeaderTitle}>Kết quả</Text>
        <Pressable onPress={() => go('/job-seeker/ai-interview')} style={({ pressed }) => [s.resultShareButton, pressed && s.pressed]}>
          <Ionicons color={C.ink} name="share-social-outline" size={18} />
        </Pressable>
      </View>
      <View style={s.resultScoreCircle}>
        <Text style={s.resultScoreNumber}>80</Text>
        <Text style={s.resultScoreLabel}>Điểm</Text>
      </View>
      <Text style={s.resultSummary}>Tốt hơn 65% ứng viên cùng vị trí</Text>
      <View style={s.resultFeedbackRow}>
        <ResultFeedbackCard icon="checkmark-done-outline" title="Ưu điểm" text="Nắm vững kiến thức Design System và tư duy sản phẩm, tự tin và nghiêm túc trả lời câu hỏi" />
        <ResultFeedbackCard icon="warning-outline" title="Nhược điểm" text="Cách trình bày quy trình nghiên cứu còn hơi rời rạc, đôi lúc hơi lúng túng nếu xoáy sâu vào câu hỏi" />
      </View>
      <Text style={s.resultSectionTitle}>Đánh giá kỹ năng</Text>
      <ResultSkillRow label="Kiến thức chuyên môn" value="9/10" progress={0.9} />
      <ResultSkillRow label="Kỹ năng giao tiếp" value="7/10" progress={0.7} />
      <ResultSkillRow label="Xử lý tình huống" value="8/10" progress={0.8} />
      <View style={s.resultAdviceCard}>
        <View style={s.resultAdviceHeader}>
          <View style={s.resultAdviceAvatar}><Text style={s.resultAdviceAvatarText}>DV</Text></View>
          <Text style={s.resultAdviceTitle}>Lời khuyên từ DevHunt</Text>
        </View>
        <Text style={s.resultAdviceText}>Bạn nên tập trung hơn vào mô hình STAR (Situation - Task - Action - Result) khi trả lời về các dự án cũ. Điều này giúp nhà tuyển dụng thấy được vai trò cụ thể của bạn.</Text>
      </View>
      <View style={s.resultActionRow}>
        <Pressable onPress={() => go('/job-seeker/ai-interview')} style={({ pressed }) => [s.resultSecondaryButton, pressed && s.pressed]}><Text style={s.resultSecondaryText}>Lưu file</Text></Pressable>
        <Pressable onPress={() => go('/job-seeker/ai-interview')} style={({ pressed }) => [s.resultPrimaryButton, pressed && s.pressed]}><Text style={s.resultPrimaryText}>Làm lại</Text></Pressable>
      </View>
    </Screen>
  );
}

function ResultFeedbackCard({ icon, title, text }: { icon: IconName; title: string; text: string }) {
  return (
    <View style={s.resultFeedbackCard}>
      <View style={s.resultFeedbackHead}>
        <Ionicons color="#0F172A" name={icon} size={26} />
        <Text style={s.resultFeedbackTitle}>{title}</Text>
      </View>
      <Text style={s.resultFeedbackText}>{text}</Text>
    </View>
  );
}

function ResultSkillRow({ label, value, progress }: { label: string; value: string; progress: number }) {
  return (
    <View style={s.resultSkillRow}>
      <View style={s.resultSkillTop}>
        <Text style={s.resultSkillLabel}>{label}</Text>
        <Text style={s.resultSkillValue}>{value}</Text>
      </View>
      <View style={s.resultSkillTrack}><View style={[s.resultSkillFill, { width: `${Math.round(progress * 100)}%` }]} /></View>
    </View>
  );
}

export function ComingSoonScreen({ title }: { title: string }) {
  return <Screen><Header title={title} /><View style={s.soon}><Ionicons color={C.primary} name="construct-outline" size={46} /><Text style={s.bigTitle}>{title}</Text><Text style={[s.body, s.center]}>Route demo đã được tạo theo Bảng High-fi Người tìm việc 2. UI chi tiết sẽ được dựng ở bước sau.</Text><Button onPress={() => go('/job-seeker')}>Về việc làm</Button></View></Screen>;
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  phone: { flex: 1, width: '100%', backgroundColor: C.bg },
  scroll: { flexGrow: 1, paddingHorizontal: 21, paddingTop: 44, paddingBottom: 40 },
  scrollWithTabs: { paddingBottom: 86 },
  header: { minHeight: 40, marginBottom: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerSpacious: { marginBottom: 48 },
  headerCompact: { marginBottom: 18 },
  headerTitle: { color: C.ink, fontSize: 16, fontWeight: '800', lineHeight: 22, textAlign: 'center' },
  iconButton: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', borderRadius: 8 },
  pressed: { opacity: 0.72 },
  hero: { padding: 18, borderRadius: 16, backgroundColor: C.primarySoft },
  heroTitle: { color: C.ink, fontSize: 20, fontWeight: '800', lineHeight: 26 },
  jobsHero: { alignItems: 'center', marginTop: -14, marginBottom: 18 },
  heroPillTop: { overflow: 'hidden', minWidth: 174, paddingHorizontal: 16, paddingVertical: 7, borderRadius: 18, backgroundColor: '#F2FF5B', color: C.ink, fontSize: 20, fontWeight: '800', lineHeight: 24, textAlign: 'center' },
  heroPillBottom: { overflow: 'hidden', minWidth: 173, marginTop: 5, paddingHorizontal: 14, paddingVertical: 6, borderRadius: 10, backgroundColor: C.primary, color: C.card, fontSize: 20, fontWeight: '800', lineHeight: 24, textAlign: 'center' },
  heroCaption: { marginTop: 22, color: C.text, fontSize: 12, fontWeight: '700', lineHeight: 16, textAlign: 'center' },
  body: { color: C.text, fontSize: 13, lineHeight: 19 },
  search: { height: 50, marginTop: 16, paddingHorizontal: 16, borderWidth: 1, borderColor: C.line, borderRadius: 14, backgroundColor: C.card, flexDirection: 'row', alignItems: 'center', gap: 10 },
  searchText: { color: C.text, fontSize: 14 },
  homeSearchLine: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 4 },
  homeSearch: { flex: 1, height: 42, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 8, backgroundColor: C.card, shadowColor: '#0F172A', shadowOpacity: 0.12, shadowRadius: 5, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  homeSearchText: { color: '#9CA3AF', fontSize: 11, fontWeight: '600' },
  homeFilter: { width: 36, height: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 8, backgroundColor: C.card, shadowColor: '#0F172A', shadowOpacity: 0.12, shadowRadius: 5, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  cvBanner: { minHeight: 64, marginTop: 16, paddingLeft: 19, paddingRight: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderRadius: 8, backgroundColor: C.primary },
  cvBannerText: { width: 210, color: C.card, fontSize: 13, fontWeight: '800', lineHeight: 17 },
  cvBannerIcon: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: 8, backgroundColor: '#36C4F4' },
  featuredHeader: { marginTop: 20, marginBottom: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  featuredTitle: { color: C.ink, fontSize: 13, fontWeight: '800', lineHeight: 18 },
  seeAll: { color: C.muted, fontSize: 11, fontWeight: '700', lineHeight: 16 },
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
  resultCount: { marginBottom: 20, color: C.text, fontSize: 17, fontWeight: '800', lineHeight: 23 },
  jobCard: { minHeight: 96, marginBottom: 14, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 16, backgroundColor: C.card },
  resultJobCard: { minHeight: 107, marginBottom: 19, paddingHorizontal: 17, paddingTop: 18, paddingBottom: 15, borderWidth: 1, borderColor: C.line, borderRadius: 10, backgroundColor: C.card },
  resultJobTitle: { color: C.text, fontSize: 14, fontWeight: '800', lineHeight: 19 },
  resultMeta: { marginTop: 9, color: C.muted, fontSize: 12, fontWeight: '600', lineHeight: 16 },
  resultLink: { alignSelf: 'flex-end', marginTop: 16, marginRight: 2, color: C.text, fontSize: 12, fontWeight: '800', lineHeight: 16 },
  savedTitle: { marginBottom: 18, color: C.ink, fontSize: 20, fontWeight: '800', lineHeight: 26 },
  detailIntro: { marginBottom: 14 },
  detailTitle: { color: C.ink, fontSize: 21, fontWeight: '900', lineHeight: 28 },
  detailCompany: { marginTop: 3, color: C.text, fontSize: 13, fontStyle: 'italic', fontWeight: '600', lineHeight: 18 },
  detailStatusRow: { flexDirection: 'row', gap: 22, marginTop: 9 },
  inlineStatus: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  inlineStatusText: { color: C.text, fontSize: 12, fontWeight: '700' },
  aiMatchCard: { minHeight: 63, marginTop: 8, marginBottom: 16, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderRadius: 14, backgroundColor: C.primarySoft },
  aiLabel: { color: C.text, fontSize: 12, fontWeight: '700', lineHeight: 16 },
  aiTitle: { marginTop: 4, color: C.ink, fontSize: 14, fontWeight: '800', lineHeight: 18 },
  aiScore: { color: C.ink, fontSize: 18, fontWeight: '900' },
  detailGrid: { gap: 12, marginBottom: 8 },
  detailMetric: { minHeight: 58, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 14, backgroundColor: C.card },
  metricLabel: { color: C.text, fontSize: 12, fontWeight: '700', lineHeight: 16 },
  metricValue: { marginTop: 4, color: C.ink, fontSize: 14, fontWeight: '800', lineHeight: 18 },
  applyJobCard: { minHeight: 73, marginBottom: 22, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 14, backgroundColor: C.card },
  reviewCard: { minHeight: 132, marginBottom: 8, padding: 16, borderRadius: 14, backgroundColor: C.card },
  reviewTitle: { color: C.text, fontSize: 12, fontWeight: '700', lineHeight: 16 },
  reviewScore: { marginTop: 2, color: C.ink, fontSize: 13, fontWeight: '800', lineHeight: 18 },
  reviewText: { marginTop: 10, color: C.text, fontSize: 12, lineHeight: 18 },
  infoField: { marginBottom: 14 },
  infoFieldLabel: { marginBottom: 8, color: C.text, fontSize: 13, fontWeight: '800', lineHeight: 18 },
  infoFieldBox: { minHeight: 40, justifyContent: 'center', paddingHorizontal: 14, borderWidth: 1, borderColor: C.line, borderRadius: 10, backgroundColor: C.card },
  infoFieldText: { color: C.text, fontSize: 12, fontWeight: '600' },
  featuredJobCard: { minHeight: 72, marginBottom: 11, paddingHorizontal: 13, paddingVertical: 10, borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 7, backgroundColor: C.card, shadowColor: '#0F172A', shadowOpacity: 0.18, shadowRadius: 3, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  featuredJobTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  featuredJobTitle: { flex: 1, color: C.ink, fontSize: 12, fontWeight: '800', lineHeight: 16 },
  viewCount: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  viewCountText: { color: C.ink, fontSize: 10, fontWeight: '600' },
  featuredCompany: { marginTop: 8, color: C.muted, fontSize: 10, fontWeight: '600', lineHeight: 14 },
  featuredJobBottom: { marginTop: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  locationPill: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  locationText: { color: C.text, fontSize: 10, fontWeight: '700', lineHeight: 14 },
  salaryText: { color: C.ink, fontSize: 10, fontWeight: '900', lineHeight: 14 },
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
  tabs: { position: 'absolute', left: 0, right: 0, bottom: 0, minHeight: 73, paddingTop: 10, paddingBottom: 9, flexDirection: 'row', justifyContent: 'space-around', borderTopWidth: 1, borderLeftWidth: 1, borderRightWidth: 1, borderTopLeftRadius: 8, borderTopRightRadius: 8, borderColor: '#9CA3AF', backgroundColor: C.card },
  tab: { alignItems: 'center', justifyContent: 'center', gap: 3, minWidth: 68, height: 48 },
  tabText: { color: C.ink, fontSize: 10, fontWeight: '800', lineHeight: 13 },
  tabActive: { color: C.ink, fontWeight: '900' },
  profile: { alignItems: 'center', paddingVertical: 20 },
  profileHero: { alignItems: 'center', marginTop: 70, marginBottom: 28 },
  profileAvatar: { width: 80, height: 80, alignItems: 'center', justifyContent: 'center', borderWidth: 5, borderColor: '#E2E8F0', borderRadius: 40, backgroundColor: C.primarySoft },
  profileAvatarText: { color: C.primary, fontSize: 22, fontWeight: '900' },
  profileName: { marginTop: 14, color: C.ink, fontSize: 17, fontWeight: '900', lineHeight: 22 },
  profileInline: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 18 },
  profileMeta: { color: C.text, fontSize: 13, fontWeight: '600', lineHeight: 18 },
  avatar: { width: 80, height: 80, alignItems: 'center', justifyContent: 'center', borderRadius: 40, backgroundColor: C.soft },
  avatarLarge: { alignSelf: 'center', width: 96, height: 96, marginBottom: 24, alignItems: 'center', justifyContent: 'center', borderRadius: 48, backgroundColor: C.soft },
  avatarText: { color: C.primary, fontSize: 20, fontWeight: '800' },
  stats: { flexDirection: 'row', gap: 9, marginHorizontal: -18, marginBottom: 46 },
  stat: { flex: 1, minHeight: 59, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4, borderRadius: 12, backgroundColor: C.card },
  statValue: { color: C.ink, fontSize: 16, fontWeight: '900', lineHeight: 20 },
  statLabel: { marginTop: 2, color: C.text, fontSize: 10, fontWeight: '700', lineHeight: 13, textAlign: 'center' },
  profileCard: { minHeight: 102, marginBottom: 16, paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, backgroundColor: C.card },
  profileCardSmall: { minHeight: 57, marginBottom: 16, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, backgroundColor: C.card },
  profileCardTitle: { color: C.ink, fontSize: 13, fontWeight: '900', lineHeight: 18 },
  profileInfoRow: { minHeight: 22, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  profileInfoLabel: { flex: 1, color: C.text, fontSize: 12, fontWeight: '700', lineHeight: 17 },
  profileInfoValue: { flex: 1.4, color: C.text, fontSize: 12, fontWeight: '600', lineHeight: 17, textAlign: 'right' },
  profileStrong: { marginTop: 8, color: C.ink, fontSize: 13, fontWeight: '800', lineHeight: 18 },
  profileCvCard: { minHeight: 89, marginBottom: 24, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: C.card },
  profileCvRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 12 },
  profileChangeCv: { color: C.text, fontSize: 12, fontWeight: '900' },
  pageLead: { marginBottom: 20, color: C.ink, fontSize: 18, fontWeight: '900', lineHeight: 28 },
  applicationStatusCard: { minHeight: 102, marginBottom: 28, paddingHorizontal: 18, paddingVertical: 17, flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', borderWidth: 1, borderColor: C.line, borderRadius: 10, backgroundColor: C.card },
  applicationStatusTitle: { color: C.text, fontSize: 15, fontWeight: '800', lineHeight: 20 },
  applicationStatusDate: { marginTop: 10, color: C.muted, fontSize: 13, lineHeight: 18 },
  statusBadge: { minWidth: 80, height: 25, alignItems: 'center', justifyContent: 'center', borderRadius: 13, backgroundColor: '#E5E7EB' },
  statusBadgeDone: { backgroundColor: C.primarySoft },
  statusBadgeText: { color: C.text, fontSize: 12, fontWeight: '700' },
  statusBadgeDoneText: { color: C.primary },
  notificationCard: { minHeight: 78, marginBottom: 18, justifyContent: 'center', paddingHorizontal: 18, borderWidth: 1, borderColor: C.line, borderRadius: 10, backgroundColor: C.card },
  notificationTitle: { color: C.text, fontSize: 14, fontWeight: '700', lineHeight: 20 },
  notificationTime: { marginTop: 6, color: C.muted, fontSize: 12, lineHeight: 18 },
  inboxCard: { minHeight: 96, marginBottom: 22, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', gap: 14, borderWidth: 1, borderColor: C.line, borderRadius: 10, backgroundColor: C.card },
  inboxAvatar: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 24, backgroundColor: C.primarySoft },
  inboxAvatarText: { color: C.primary, fontSize: 18, fontWeight: '900' },
  inboxTitle: { color: C.text, fontSize: 15, fontWeight: '800', lineHeight: 20 },
  inboxPreview: { marginTop: 6, color: C.text, fontSize: 13, lineHeight: 18 },
  chatHeader: { minHeight: 114, paddingHorizontal: 21, paddingTop: 42, flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: C.card },
  chatCompanyAvatar: { width: 47, height: 47, alignItems: 'center', justifyContent: 'center', borderRadius: 24, backgroundColor: C.primarySoft },
  chatCompanyInitial: { color: C.primary, fontSize: 18, fontWeight: '900' },
  chatHeaderTitle: { color: C.ink, fontSize: 15, fontWeight: '800', lineHeight: 20 },
  chatOnlineRow: { marginTop: 3, flexDirection: 'row', alignItems: 'center', gap: 7 },
  onlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#16A34A' },
  chatOnlineText: { color: C.text, fontSize: 12, fontWeight: '600' },
  chatContent: { flexGrow: 1, paddingHorizontal: 19, paddingTop: 30, paddingBottom: 120 },
  chatBubbleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 11, marginBottom: 58 },
  chatBubbleRowMe: { justifyContent: 'flex-end' },
  chatSmallAvatar: { width: 34, height: 34, alignItems: 'center', justifyContent: 'center', borderRadius: 17, backgroundColor: C.primarySoft },
  chatSmallInitial: { color: C.primary, fontSize: 13, fontWeight: '900' },
  chatBubbleOther: { maxWidth: 215, minHeight: 112, padding: 14, borderRadius: 14, backgroundColor: C.card },
  chatBubbleMe: { maxWidth: 215, minHeight: 112, padding: 14, borderRadius: 14, backgroundColor: C.primary },
  chatBubbleText: { color: C.text, fontSize: 14, fontWeight: '600', lineHeight: 20 },
  messageInputBar: { position: 'absolute', left: 0, right: 0, bottom: 0, minHeight: 76, paddingHorizontal: 8, paddingBottom: 22, flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: C.bg },
  messageInput: { flex: 1, height: 41, justifyContent: 'center', paddingHorizontal: 14, borderWidth: 1, borderColor: C.line, borderRadius: 12, backgroundColor: C.card },
  sendButton: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center', borderRadius: 16, backgroundColor: C.primary },
  companyCover: { height: 129, marginHorizontal: -21, marginTop: -44, paddingHorizontal: 21, paddingTop: 52, backgroundColor: '#E2E8F0' },
  companyHeader: { marginTop: -36, marginBottom: 24 },
  companyLogo: { width: 72, height: 72, alignItems: 'center', justifyContent: 'center', borderRadius: 36, backgroundColor: C.primarySoft },
  companyLogoText: { color: C.primary, fontSize: 24, fontWeight: '900' },
  companyShare: { position: 'absolute', right: 4, top: 77, width: 32, height: 31, alignItems: 'center', justifyContent: 'center', borderRadius: 16, backgroundColor: C.card },
  companyName: { marginTop: 10, color: C.ink, fontSize: 16, fontWeight: '800', lineHeight: 20 },
  companySub: { marginTop: 6, color: C.text, fontSize: 12, fontWeight: '600', lineHeight: 16 },
  companyStats: { flexDirection: 'row', gap: 10, marginBottom: 26 },
  companyTabs: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 18, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: C.line },
  companyTab: { color: C.text, fontSize: 14, fontWeight: '800' },
  companyTabActive: { color: C.ink, fontSize: 14, fontWeight: '900' },
  companyInfoCard: { minHeight: 51, marginTop: 16, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 10, backgroundColor: C.card },
  cvCard: { minHeight: 110, marginBottom: 24, paddingHorizontal: 18, paddingTop: 16, borderWidth: 1, borderColor: C.line, borderRadius: 10, backgroundColor: C.card },
  cvCardTitle: { color: C.text, fontSize: 15, fontWeight: '800', lineHeight: 20 },
  cvCardMeta: { marginTop: 8, color: C.muted, fontSize: 13, lineHeight: 18 },
  cvCardAction: { alignSelf: 'flex-end', marginTop: 15, marginRight: 6, color: C.text, fontSize: 13, fontWeight: '700' },
  cvUploadAction: { marginTop: 134 },
  uploadSubtitle: { alignSelf: 'center', maxWidth: 232, marginTop: -12, marginBottom: 26, color: C.text, fontSize: 13, fontWeight: '600', lineHeight: 18, textAlign: 'center' },
  uploadHeroBox: { minHeight: 209, marginBottom: 32, alignItems: 'center', justifyContent: 'center', padding: 18, borderRadius: 14, backgroundColor: C.card },
  uploadIconCircle: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', borderRadius: 18, backgroundColor: C.primarySoft },
  uploadHeroTitle: { marginTop: 12, color: C.ink, fontSize: 15, fontWeight: '900', lineHeight: 20 },
  uploadHeroMeta: { marginTop: 8, color: C.text, fontSize: 12, fontWeight: '600', lineHeight: 17, textAlign: 'center' },
  aiScanButton: { height: 33, marginTop: 16, paddingHorizontal: 18, alignItems: 'center', justifyContent: 'center', borderRadius: 17, backgroundColor: C.primarySoft },
  aiScanText: { color: C.primary, fontSize: 13, fontWeight: '800' },
  cvStandardCard: { minHeight: 103, marginHorizontal: -5, marginBottom: 22, paddingHorizontal: 16, paddingTop: 12, borderRadius: 14, backgroundColor: C.card },
  cvStandardTitle: { color: C.ink, fontSize: 14, fontWeight: '800', lineHeight: 20 },
  cvStandardRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 22 },
  cvStandardItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cvStandardText: { color: C.text, fontSize: 12, fontWeight: '700' },
  uploadSectionTitle: { marginBottom: 10, color: C.ink, fontSize: 14, fontWeight: '800', lineHeight: 18 },
  uploadedCvCard: { minHeight: 89, marginBottom: 72, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: C.card },
  uploadSaveAction: { marginTop: 'auto' },
  coverTitle: { marginTop: 10, color: C.ink, fontSize: 22, fontWeight: '900', lineHeight: 28 },
  coverHelp: { maxWidth: 280, marginTop: 8, marginBottom: 20, color: C.text, fontSize: 14, lineHeight: 20 },
  coverTextarea: { minHeight: 280, paddingHorizontal: 18, paddingTop: 16, borderWidth: 1, borderColor: C.line, borderRadius: 10, backgroundColor: C.card, color: C.ink, fontSize: 14, lineHeight: 20 },
  coverAction: { marginTop: 211 },
  languageHeader: { minHeight: 40, marginBottom: 29, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  languageHeaderTitle: { flex: 1, minWidth: 120, color: C.ink, fontSize: 16, fontWeight: '800', lineHeight: 24, textAlign: 'center' },
  languageHeaderSpace: { width: 36, height: 36 },
  languageSearch: { height: 37, marginHorizontal: 11, marginTop: 0, marginBottom: 32, paddingHorizontal: 13, flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1, borderColor: C.line, borderRadius: 10, backgroundColor: C.card },
  languageSearchInput: { flex: 1, color: C.ink, fontSize: 11, fontWeight: '600', paddingVertical: 0 },
  languageSection: { marginBottom: 17, marginLeft: 3, color: C.ink, fontSize: 16, fontWeight: '900', lineHeight: 20 },
  languageSectionAll: { marginTop: 28, marginBottom: 10, marginLeft: 3, color: C.ink, fontSize: 14, fontWeight: '900', lineHeight: 18 },
  languageRow: { minHeight: 37, marginBottom: 0, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 18, borderRadius: 10, backgroundColor: 'transparent' },
  languageRowFeatured: { minHeight: 54, marginHorizontal: 3, marginBottom: 25, paddingHorizontal: 9, gap: 24, borderWidth: 1, borderColor: C.line, backgroundColor: C.card, shadowColor: '#0F172A', shadowOpacity: 0.05, shadowRadius: 5, shadowOffset: { width: 0, height: 2 }, elevation: 1 },
  languageRowSelected: { borderColor: C.primary, backgroundColor: C.card },
  languageCode: { width: 28, color: C.ink, fontSize: 15, fontWeight: '800', lineHeight: 19, textAlign: 'center' },
  languageLabel: { flex: 1, color: C.ink, fontSize: 13, fontWeight: '800', lineHeight: 18 },
  languageAction: { marginTop: 17, marginBottom: 8 },
  field: { gap: 7, marginBottom: 16 },
  label: { color: C.text, fontSize: 13, fontWeight: '700' },
  input: { minHeight: 48, paddingHorizontal: 14, borderWidth: 1, borderColor: C.line, borderRadius: 14, backgroundColor: C.card, color: C.ink, fontSize: 14 },
  textarea: { minHeight: 108, paddingTop: 12, textAlignVertical: 'top' },
  doc: { minHeight: 68, marginBottom: 12, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderColor: C.line, borderRadius: 16, backgroundColor: C.card },
  docActive: { borderColor: C.primary, backgroundColor: C.primarySoft },
  skillGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 6 },
  timeline: { marginTop: 16 },
  timelineItem: { flexDirection: 'row', gap: 14, marginBottom: 24 },
  dot: { width: 12, height: 12, marginTop: 5, borderRadius: 6, backgroundColor: C.primary },
  timelineText: { flex: 1, paddingBottom: 18, borderBottomWidth: 1, borderBottomColor: C.line },
  project: { marginBottom: 14, padding: 16, borderRadius: 16, backgroundColor: C.card },
  helperText: { marginTop: -8, marginBottom: 8, color: C.muted, fontSize: 10, fontStyle: 'italic' },
  keyBadge: { alignSelf: 'center', alignItems: 'center', justifyContent: 'center', width: 74, height: 74, marginTop: 48, marginBottom: 52, borderRadius: 37, backgroundColor: C.primarySoft },
  passwordField: { marginBottom: 12 },
  passwordLabel: { marginBottom: 9, color: C.text, fontSize: 14, fontWeight: '800', lineHeight: 20 },
  passwordInput: { height: 40, paddingHorizontal: 18, borderWidth: 1, borderColor: C.line, borderRadius: 10, backgroundColor: C.card, color: C.ink, fontSize: 12 },
  passwordInputLarge: { fontSize: 20, fontWeight: '800' },
  forgotPasswordLink: { alignSelf: 'flex-end', marginTop: 4, marginBottom: 141, color: C.text, fontSize: 12, fontWeight: '800' },
  securityStatusCard: { minHeight: 72, marginBottom: 30, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 12, backgroundColor: C.card },
  securityTitle: { color: C.ink, fontSize: 15, fontWeight: '800', lineHeight: 20 },
  securitySub: { marginTop: 5, color: C.text, fontSize: 13, fontWeight: '600', lineHeight: 17 },
  securitySection: { marginTop: 6, marginBottom: 16, color: C.ink, fontSize: 16, fontWeight: '800', lineHeight: 20 },
  securityRow: { minHeight: 72, marginHorizontal: -6, marginBottom: 21, paddingHorizontal: 13, flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 12, backgroundColor: C.card },
  securityRowTitle: { color: C.ink, fontSize: 15, fontWeight: '800', lineHeight: 20 },
  securityRowSub: { marginTop: 5, color: C.text, fontSize: 13, fontWeight: '600', lineHeight: 17 },
  miniSwitch: { width: 45, height: 23, padding: 3, borderRadius: 12, backgroundColor: C.line },
  miniSwitchOn: { backgroundColor: C.primary },
  miniKnob: { width: 18, height: 17, borderRadius: 9, backgroundColor: C.card },
  miniKnobOn: { transform: [{ translateX: 21 }] },
  smartFilterCard: { minHeight: 111, marginHorizontal: -6, marginBottom: 26, paddingHorizontal: 25, paddingVertical: 15, flexDirection: 'row', alignItems: 'flex-start', gap: 12, borderRadius: 12, backgroundColor: C.card },
  settingsRow: { minHeight: 62, marginBottom: 15, paddingHorizontal: 8, flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: 1, borderBottomColor: C.line },
  helpSectionTitle: { marginBottom: 18, color: C.ink, fontSize: 16, fontWeight: '800', lineHeight: 20 },
  helpTopic: { minHeight: 59, marginHorizontal: -6, marginBottom: 19, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 12, backgroundColor: C.card },
  helpTopicText: { flex: 1, color: C.ink, fontSize: 15, fontWeight: '800', lineHeight: 20 },
  helpLabel: { marginBottom: 8, color: C.text, fontSize: 12, fontWeight: '800', lineHeight: 17 },
  helpInput: { height: 40, marginBottom: 10, paddingHorizontal: 15, borderWidth: 1, borderColor: C.line, borderRadius: 10, backgroundColor: C.card, color: C.ink, fontSize: 12 },
  helpTextarea: { minHeight: 115, marginBottom: 14, paddingHorizontal: 15, paddingTop: 12, borderWidth: 1, borderColor: C.line, borderRadius: 10, backgroundColor: C.card, color: C.ink, fontSize: 12, lineHeight: 18 },
  helpSubmitAction: { marginTop: 14 },
  helpContacts: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 15 },
  helpContact: { width: '45%', height: 36, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 10, backgroundColor: C.card },
  helpContactText: { color: C.ink, fontSize: 14, fontWeight: '900' },
  termsTabs: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: -21, marginBottom: 8, paddingHorizontal: 21, paddingBottom: 20, borderBottomWidth: 1, borderBottomColor: C.line },
  termsTab: { paddingBottom: 14, color: C.text, fontSize: 15, fontWeight: '700' },
  termsTabActive: { paddingBottom: 14, color: C.ink, fontSize: 15, fontWeight: '900', borderBottomWidth: 2, borderBottomColor: C.primary },
  termsUpdated: { marginBottom: 10, color: C.text, fontSize: 14, fontWeight: '800', lineHeight: 18 },
  termsHeading: { marginTop: 8, marginBottom: 8, color: C.ink, fontSize: 16, fontWeight: '800', lineHeight: 22 },
  termsBody: { marginBottom: 12, color: C.text, fontSize: 12, fontWeight: '600', lineHeight: 20 },
  termsSecurityCard: { minHeight: 101, marginHorizontal: 11, marginTop: 18, marginBottom: 16, paddingHorizontal: 24, flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 12, backgroundColor: C.card },
  cookieTitle: { marginTop: 12, marginBottom: 8, color: C.ink, fontSize: 20, fontWeight: '800', lineHeight: 26 },
  cookieRow: { minHeight: 80, marginBottom: 25, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 12, backgroundColor: C.card },
  cookieRowTitle: { color: C.ink, fontSize: 15, fontWeight: '800', lineHeight: 20 },
  cookieRowBody: { marginTop: 6, color: C.text, fontSize: 13, fontWeight: '600', lineHeight: 17 },
  scheduleHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  scheduleMonth: { color: C.ink, fontSize: 16, fontWeight: '900', lineHeight: 20 },
  rowMini: { flexDirection: 'row', gap: 18 },
  weekRow: { flexDirection: 'row', gap: 16, marginHorizontal: -36, marginTop: 22, marginBottom: 28 },
  dayCell: { width: 41, minHeight: 64, alignItems: 'center', justifyContent: 'center', borderRadius: 14, backgroundColor: C.card },
  dayCellActive: { backgroundColor: C.primary },
  dayText: { color: C.text, fontSize: 13, fontWeight: '800', lineHeight: 22, textAlign: 'center' },
  dayTextActive: { color: C.card },
  scheduleTodayTitle: { marginBottom: 18, color: C.ink, fontSize: 14, fontWeight: '900', lineHeight: 18 },
  scheduleCard: { minHeight: 98, marginBottom: 24, paddingHorizontal: 4, flexDirection: 'row', alignItems: 'center', gap: 18 },
  scheduleTime: { width: 72, color: C.ink, fontSize: 13, fontWeight: '900', lineHeight: 18 },
  scheduleLine: { width: 2, alignSelf: 'stretch', borderRadius: 1, backgroundColor: C.primary },
  scheduleEvent: { flex: 1, minHeight: 94, justifyContent: 'center', paddingHorizontal: 18, borderRadius: 14, backgroundColor: C.card },
  scheduleEventTitle: { color: C.ink, fontSize: 14, fontWeight: '900', lineHeight: 18 },
  schedulePlaceRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 },
  schedulePlace: { color: C.text, fontSize: 12, fontWeight: '800', lineHeight: 16 },
  scheduleAction: { marginTop: 158 },
  assistantCard: { minHeight: 174, marginHorizontal: 8, marginBottom: 18, paddingHorizontal: 20, paddingTop: 18, paddingBottom: 16, borderRadius: 16, backgroundColor: C.card },
  assistantHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  assistantIcon: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', borderRadius: 18, backgroundColor: C.primarySoft },
  assistantIconText: { color: C.primary, fontSize: 12, fontWeight: '900' },
  aiSetupLead: { marginBottom: 22, color: C.ink, fontSize: 18, fontWeight: '900', lineHeight: 23 },
  assistantTitle: { color: C.ink, fontSize: 13, fontWeight: '800', lineHeight: 18 },
  assistantMessage: { marginTop: 8, color: C.text, fontSize: 12, fontWeight: '600', lineHeight: 19 },
  aiFieldLabel: { marginTop: 10, marginBottom: 11, color: C.ink, fontSize: 14, fontWeight: '900', lineHeight: 18 },
  aiPositionInput: { height: 40, marginBottom: 12, paddingHorizontal: 16, borderWidth: 1, borderColor: C.line, borderRadius: 10, backgroundColor: C.card, color: C.ink, fontSize: 12 },
  aiChoiceRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  aiChoicePill: { width: 99, height: 40, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.line, borderRadius: 10, backgroundColor: C.card },
  aiChoicePillActive: { borderColor: C.primary, backgroundColor: C.primary },
  aiChoiceText: { color: C.text, fontSize: 12, fontWeight: '800' },
  aiChoiceTextActive: { color: C.card },
  aiModeRow: { flexDirection: 'row', gap: 36, marginTop: 4, marginBottom: 38, paddingLeft: 16 },
  aiModeCard: { width: 122, height: 45, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: 12, backgroundColor: C.card },
  aiModeCardActive: { backgroundColor: C.primary },
  aiModeText: { color: C.text, fontSize: 13, fontWeight: '700' },
  aiModeTextActive: { color: C.card },
  aiStartAction: { marginBottom: 16 },
  aiSessionRoot: { flex: 1, backgroundColor: C.bg },
  aiSessionHeader: { height: 127, paddingTop: 45, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'flex-start', backgroundColor: '#2BB9F2' },
  aiHeaderAvatar: { width: 34, height: 33, marginTop: 0, marginLeft: 4, alignItems: 'center', justifyContent: 'center', borderRadius: 17, backgroundColor: C.primarySoft },
  aiHeaderAvatarText: { color: C.primary, fontSize: 11, fontWeight: '900' },
  aiHeaderInfo: { marginLeft: 15, marginTop: 0 },
  aiHeaderTitle: { color: C.ink, fontSize: 15, fontWeight: '800', lineHeight: 20 },
  aiHeaderStatusRow: { marginTop: 1, flexDirection: 'row', alignItems: 'center', gap: 6 },
  aiStatusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#000000' },
  aiHeaderStatus: { color: '#000000', fontSize: 12, fontWeight: '700', lineHeight: 16 },
  aiEndAction: { marginLeft: 'auto', marginTop: 5, paddingHorizontal: 4, paddingVertical: 2 },
  aiEndText: { color: '#000000', fontSize: 13, fontWeight: '800', lineHeight: 18 },
  aiProgressTrack: { position: 'absolute', left: 30, right: 26, bottom: 17, height: 8, overflow: 'hidden', borderRadius: 8, backgroundColor: C.card },
  aiProgressFill: { height: 8, borderRadius: 8, backgroundColor: '#000000' },
  aiChatContent: { paddingTop: 19, paddingHorizontal: 19, paddingBottom: 94 },
  aiChatDate: { alignSelf: 'center', marginBottom: 29, paddingHorizontal: 10, paddingVertical: 3, color: C.text, fontSize: 13, fontWeight: '700', lineHeight: 17 },
  aiChatBubbleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 7, marginBottom: 40 },
  aiChatBubbleRowMine: { justifyContent: 'flex-end', gap: 11 },
  aiBubbleAvatar: { width: 34, height: 34, alignItems: 'center', justifyContent: 'center', borderRadius: 17, backgroundColor: C.primarySoft },
  aiBubbleAvatarText: { color: C.primary, fontSize: 10, fontWeight: '900' },
  aiChatBubble: { maxWidth: 215, minHeight: 112, paddingHorizontal: 14, paddingVertical: 13, borderRadius: 14, backgroundColor: C.card },
  aiChatBubbleMine: { backgroundColor: C.primary },
  aiChatBubbleText: { color: C.text, fontSize: 14, fontWeight: '600', lineHeight: 20 },
  aiChatBubbleTextMine: { color: C.card },
  aiComposer: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 68, paddingHorizontal: 8, paddingBottom: 12, flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: C.bg },
  aiComposerPlus: { width: 28, height: 41, alignItems: 'center', justifyContent: 'center' },
  aiComposerInput: { flex: 1, height: 41, paddingHorizontal: 16, borderWidth: 1, borderColor: C.line, borderRadius: 12, backgroundColor: C.card, color: C.ink, fontSize: 13 },
  aiSendButton: { width: 32, height: 29, alignItems: 'center', justifyContent: 'center', borderRadius: 15, backgroundColor: C.primary },
  aiVoiceStage: { flex: 1, alignItems: 'center', paddingTop: 64 },
  aiVoiceTitle: { marginBottom: 20, color: C.ink, fontSize: 14, fontWeight: '800', lineHeight: 18 },
  aiVoiceAvatar: { width: 72, height: 72, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.line, borderRadius: 15, backgroundColor: '#E2E8F0' },
  aiVoiceAvatarText: { color: C.ink, fontSize: 22, fontWeight: '900' },
  aiWaveRow: { height: 62, marginTop: 27, marginBottom: 28, flexDirection: 'row', alignItems: 'center', gap: 9 },
  aiWaveBar: { width: 5, borderRadius: 20, backgroundColor: '#5ABADB' },
  aiVoiceQuestion: { width: 293, color: '#00000063', fontSize: 14, fontWeight: '700', lineHeight: 18, textAlign: 'center' },
  aiVoiceDock: { height: 158, paddingHorizontal: 14, paddingTop: 38, flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', backgroundColor: '#2BB9F27D' },
  aiVoiceSideAction: { width: 76, alignItems: 'center' },
  aiVoiceSideCircle: { width: 43, height: 41, alignItems: 'center', justifyContent: 'center', borderRadius: 22, backgroundColor: C.bg },
  aiVoiceSideCircleActive: { backgroundColor: C.primary },
  aiVoiceControlText: { marginTop: 8, color: C.ink, fontSize: 13, fontWeight: '800', lineHeight: 17 },
  aiMicButton: { width: 74, height: 72, marginTop: -15, alignItems: 'center', justifyContent: 'center', borderRadius: 37, backgroundColor: C.bg },
  aiMicButtonOff: { backgroundColor: C.text },
  chatStatus: { marginTop: -20, marginBottom: 40, color: C.text, fontSize: 12, fontWeight: '700', textAlign: 'center' },
  chatDate: { marginBottom: 24, color: C.text, fontSize: 14, fontWeight: '700', textAlign: 'center' },
  voicePrompt: { minHeight: 470, alignItems: 'center', justifyContent: 'center', gap: 22 },
  voiceControls: { minHeight: 132, marginHorizontal: -21, paddingHorizontal: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: C.card },
  voiceControl: { alignItems: 'center', gap: 8 },
  voiceControlText: { color: C.ink, fontSize: 14, fontWeight: '800' },
  scoreCircle: { alignSelf: 'center', alignItems: 'center', justifyContent: 'center', width: 93, height: 93, marginTop: 8, borderRadius: 47, backgroundColor: C.primarySoft },
  resultHeader: { minHeight: 40, marginBottom: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  resultHeaderTitle: { flex: 1, color: C.ink, fontSize: 20, fontWeight: '900', lineHeight: 26, textAlign: 'center' },
  resultShareButton: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center', borderRadius: 14, backgroundColor: C.bg },
  resultScoreCircle: { alignSelf: 'center', width: 93, height: 91, marginTop: 4, alignItems: 'center', justifyContent: 'center', borderWidth: 7, borderColor: '#2ECC71', borderRadius: 47, backgroundColor: C.card },
  resultScoreNumber: { color: '#000000', fontSize: 24, fontWeight: '900', lineHeight: 28, textAlign: 'center' },
  resultScoreLabel: { color: '#000000', fontSize: 13, fontWeight: '800', lineHeight: 16, textAlign: 'center' },
  resultSummary: { alignSelf: 'center', marginTop: 6, marginBottom: 14, paddingHorizontal: 10, paddingVertical: 5, color: C.ink, fontSize: 13, fontWeight: '800', lineHeight: 17, textAlign: 'center' },
  resultFeedbackRow: { flexDirection: 'row', gap: 12, marginHorizontal: 5, marginBottom: 11 },
  resultFeedbackCard: { flex: 1, minHeight: 140, paddingHorizontal: 10, paddingTop: 13, borderRadius: 20, backgroundColor: '#2BB9F2' },
  resultFeedbackHead: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  resultFeedbackTitle: { flex: 1, color: C.ink, fontSize: 14, fontWeight: '900', lineHeight: 18 },
  resultFeedbackText: { color: '#000000', fontSize: 11, fontWeight: '600', lineHeight: 16 },
  resultSectionTitle: { marginBottom: 4, marginLeft: 5, color: '#334155', fontSize: 14, fontWeight: '900', lineHeight: 18 },
  resultSkillRow: { marginBottom: 8 },
  resultSkillTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 5 },
  resultSkillLabel: { color: '#00000099', fontSize: 12, fontWeight: '800', lineHeight: 16 },
  resultSkillValue: { color: '#636465', fontSize: 12, fontWeight: '900', lineHeight: 16 },
  resultSkillTrack: { height: 8, overflow: 'hidden', borderRadius: 8, backgroundColor: C.card },
  resultSkillFill: { height: 8, borderRadius: 8, backgroundColor: '#000000' },
  resultAdviceCard: { minHeight: 145, marginTop: 4, marginHorizontal: 10, paddingHorizontal: 13, paddingTop: 10, paddingBottom: 12, borderWidth: 1, borderColor: '#4C4D5B', borderRadius: 8, backgroundColor: C.card },
  resultAdviceHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  resultAdviceAvatar: { width: 32, height: 29, alignItems: 'center', justifyContent: 'center', borderRadius: 8, backgroundColor: '#2BB9F2' },
  resultAdviceAvatarText: { color: '#000000', fontSize: 12, fontWeight: '900' },
  resultAdviceTitle: { color: C.ink, fontSize: 14, fontWeight: '900', lineHeight: 18 },
  resultAdviceText: { color: C.text, fontSize: 12, fontWeight: '600', lineHeight: 18 },
  resultActionRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 17, marginHorizontal: 9, marginBottom: 8 },
  resultSecondaryButton: { width: 118, height: 40, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.line, borderRadius: 18, backgroundColor: C.card },
  resultPrimaryButton: { width: 118, height: 40, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.line, borderRadius: 18, backgroundColor: '#2BB9F2' },
  resultSecondaryText: { color: C.ink, fontSize: 14, fontWeight: '900', lineHeight: 18 },
  resultPrimaryText: { color: C.card, fontSize: 14, fontWeight: '900', lineHeight: 18 },
  feedbackGrid: { flexDirection: 'row', gap: 24, marginBottom: 10 },
  feedbackCard: { flex: 1, minHeight: 140, padding: 14, borderRadius: 14, backgroundColor: C.card },
  menuTitle: { marginTop: 12, marginBottom: 6, color: C.ink, fontSize: 28, fontWeight: '800' },
  staticContent: { flex: 1 },
  staticContentWithTabs: { paddingBottom: 76 },
  drawer: { flex: 1, width: 280, alignSelf: 'flex-start' },
  drawerPanel: { flex: 1, width: 280, paddingTop: 56, paddingBottom: 18, paddingHorizontal: 10, backgroundColor: C.card },
  menuOverlay: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, zIndex: 20, elevation: 20 },
  menuBackdrop: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(15, 23, 42, 0.34)' },
  drawerProfile: { height: 40, flexDirection: 'row', alignItems: 'center', paddingLeft: 10 },
  drawerAvatar: { width: 34, height: 34, alignItems: 'center', justifyContent: 'center', borderRadius: 17, backgroundColor: C.primarySoft },
  drawerAvatarText: { color: C.primary, fontSize: 12, fontWeight: '800' },
  drawerName: { marginLeft: 19, color: C.ink, fontSize: 15, fontWeight: '700', lineHeight: 21 },
  drawerDivider: { height: 1, marginTop: 13, marginHorizontal: 6, backgroundColor: C.line },
  drawerItems: { marginTop: 32, gap: 11 },
  drawerItem: { height: 35, width: '100%', flexDirection: 'row', alignItems: 'center', gap: 10, paddingLeft: 7, paddingRight: 12, borderRadius: 10 },
  drawerItemActive: { backgroundColor: C.primarySoft },
  drawerItemText: { flex: 1, flexShrink: 1, color: C.text, fontSize: 15, fontWeight: '500', lineHeight: 21 },
  drawerItemTextActive: { color: C.primary, fontWeight: '700' },
  drawerFooterDivider: { height: 1, marginTop: 'auto', marginHorizontal: -10, backgroundColor: C.line },
  logoutRow: { height: 44, marginTop: 10, marginBottom: 8, flexDirection: 'row', alignItems: 'center', gap: 12, paddingLeft: 21 },
  logoutText: { color: '#EF4444', fontSize: 15, fontWeight: '600', lineHeight: 19 },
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
