import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { PropsWithChildren, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextStyle,
  View,
} from 'react-native';

const colors = {
  background: '#F8FAFC',
  white: '#FFFFFF',
  ink: '#0F172A',
  text: '#334155',
  muted: '#64748B',
  placeholder: '#94A3B8',
  line: '#CBD5E1',
  soft: '#E2E8F0',
  primary: '#2BB9F2',
  primaryDark: '#0EA5E9',
  danger: '#FA0330',
  disabled: '#CBD5E1',
};

type Route =
  | '/'
  | '/authentication'
  | '/authentication/role'
  | '/authentication/login'
  | '/authentication/register'
  | '/authentication/forgot-password'
  | '/authentication/setup-account'
  | '/authentication/otp'
  | '/authentication/reset-password'
  | '/authentication/terms'
  | '/authentication/privacy'
  | '/job-seeker';

function goTo(route: Route) {
  router.push(route);
}

function Screen({
  children,
  tone = 'white',
  top = 'regular',
}: PropsWithChildren<{ tone?: 'white' | 'soft'; top?: 'regular' | 'compact' | 'welcome' }>) {
  return (
    <SafeAreaView style={[styles.safeArea, tone === 'soft' && styles.softScreen]}>
      <ScrollView
        bounces={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        persistentScrollbar
        showsVerticalScrollIndicator={false}>
        <View
          style={[
            styles.phoneFrame,
            top === 'compact' && styles.phoneFrameCompact,
            top === 'welcome' && styles.phoneFrameWelcome,
          ]}>
          {children}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Title({ children, style }: PropsWithChildren<{ style?: StyleProp<TextStyle> }>) {
  return <Text style={[styles.title, style]}>{children}</Text>;
}

function Subtitle({ children, center = false }: PropsWithChildren<{ center?: boolean }>) {
  return <Text style={[styles.subtitle, center && styles.centerText]}>{children}</Text>;
}

function Button({
  children,
  onPress,
  variant = 'primary',
  disabled = false,
}: PropsWithChildren<{
  onPress?: () => void;
  variant?: 'primary' | 'danger' | 'secondary' | 'disabled';
  disabled?: boolean;
}>) {
  const [active, setActive] = useState(false);
  const isDisabled = disabled || variant === 'disabled';

  function handlePress() {
    setActive(true);
    setTimeout(() => {
      onPress?.();
      setActive(false);
    }, 140);
  }

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={handlePress}
      style={({ pressed }) => [
        styles.button,
        variant === 'danger' && styles.dangerButton,
        variant === 'secondary' && styles.secondaryButton,
        isDisabled && styles.disabledButton,
        active && !isDisabled && styles.buttonActive,
        pressed && !disabled && styles.pressed,
      ]}>
      <Text style={[styles.buttonText, (variant === 'secondary' || isDisabled) && styles.darkButtonText]}>
        {children}
      </Text>
    </Pressable>
  );
}

function Field({
  label,
  placeholder,
  secureTextEntry = false,
}: {
  label: string;
  placeholder?: string;
  secureTextEntry?: boolean;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={colors.placeholder}
        secureTextEntry={secureTextEntry}
        style={styles.input}
      />
    </View>
  );
}

function RoleCard({
  title,
  body,
  icon,
  onPress,
}: {
  title: string;
  body: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
}) {
  const [selected, setSelected] = useState(false);

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        setSelected(true);
        setTimeout(onPress, 140);
      }}
      style={({ pressed }) => [
        styles.roleCard,
        selected && styles.roleCardSelected,
        pressed && styles.pressed,
      ]}>
      <View style={[styles.roleIcon, selected && styles.roleIconSelected]}>
        <Ionicons color={selected ? colors.white : colors.primary} name={icon} size={26} />
      </View>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardText}>{body}</Text>
    </Pressable>
  );
}

function CheckRow({ label, onPress }: { label: string; onPress: () => void }) {
  const [checked, setChecked] = useState(false);

  return (
    <View style={styles.checkRow}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked }}
        hitSlop={10}
        onPress={() => setChecked((value) => !value)}
        style={[styles.checkbox, checked && styles.checkboxChecked]}>
        {checked ? <Ionicons color={colors.white} name="checkmark" size={14} /> : null}
      </Pressable>
      <Pressable onPress={onPress} hitSlop={10}>
        <Text style={styles.checkLabel}>{label}</Text>
      </Pressable>
    </View>
  );
}

export function WelcomeScreen() {
  return (
    <Screen tone="soft" top="welcome">
      <View style={styles.welcomeLayout}>
        <View style={styles.logo}>
          <Text style={styles.logoText}>Logo app</Text>
        </View>

        <Title style={styles.welcomeTitle}>Kết nối đúng việc làm{'\n'}Đúng người phù hợp</Title>
        <Subtitle center>
          Khám phá cơ hội nghề nghiệp hoặc tìm ứng viên phù hợp trong một nền tảng duy nhất.
        </Subtitle>

        <View style={styles.welcomeButton}>
          <Button onPress={() => goTo('/authentication/login')}>Bắt đầu</Button>
        </View>
      </View>
    </Screen>
  );
}

export function LoginScreen() {
  return (
    <Screen>
      <Title>Đăng nhập</Title>
      <Subtitle>Chào mừng bạn quay lại với DevHunt.</Subtitle>

      <View style={styles.loginForm}>
        <Field label="Email" placeholder="Nhập email" />
        <Field label="Mật khẩu" placeholder="Nhập mật khẩu" secureTextEntry />
      </View>

      <Pressable onPress={() => goTo('/authentication/forgot-password')} style={styles.forgotLink}>
        <Text style={styles.linkText}>Quên mật khẩu?</Text>
      </Pressable>

      <Button onPress={() => goTo('/job-seeker')}>Đăng nhập</Button>

      <Text style={styles.dividerText}>Hoặc tiếp tục với</Text>
      <Button variant="danger" onPress={() => goTo('/job-seeker')}>
        Google
      </Button>

      <Pressable onPress={() => goTo('/authentication/register')} style={styles.bottomLink}>
        <Text style={styles.linkText}>Tạo tài khoản mới</Text>
      </Pressable>
    </Screen>
  );
}

export function RegisterScreen() {
  return (
    <Screen>
      <Title>Tạo tài khoản</Title>

      <View style={styles.registerFields}>
        <Field label="Họ và tên" placeholder="Nhập họ và tên" />
        <Field label="Email" placeholder="Nhập email" />
        <Field label="Mật khẩu" placeholder="Nhập mật khẩu" secureTextEntry />
        <Field label="Xác nhận mật khẩu" placeholder="Nhập lại mật khẩu" secureTextEntry />
      </View>

      <View style={styles.checks}>
        <CheckRow label="Điều khoản sử dụng" onPress={() => goTo('/authentication/terms')} />
        <CheckRow label="Quyền riêng tư" onPress={() => goTo('/authentication/privacy')} />
      </View>

      <Button variant="disabled" onPress={() => goTo('/authentication/role')}>
        Tạo tài khoản
      </Button>

      <Pressable onPress={() => goTo('/authentication/login')} style={styles.bottomLink}>
        <Text style={styles.linkText}>Đã có tài khoản? Đăng nhập</Text>
      </Pressable>
    </Screen>
  );
}

export function RoleScreen() {
  return (
    <Screen>
      <Title>Bạn muốn sử dụng ứng dụng với vai trò nào?</Title>

      <View style={styles.roleCards}>
        <RoleCard
          body="Tìm việc phù hợp, lưu việc, ứng tuyển và theo dõi tiến trình."
          icon="person-outline"
          onPress={() => goTo('/authentication/terms')}
          title="Người tìm việc"
        />
        <RoleCard
          body="Đăng tin tuyển dụng, quản lý ứng viên và sàng lọc hồ sơ."
          icon="business-outline"
          onPress={() => goTo('/authentication/terms')}
          title="Nhà tuyển dụng"
        />
      </View>
    </Screen>
  );
}

export function ForgotPasswordScreen() {
  return (
    <Screen>
      <Title>Quên mật khẩu</Title>

      <View style={styles.forgotForm}>
        <Field label="Email" placeholder="Nhập email" />
        <Button onPress={() => goTo('/authentication/otp')}>Gửi liên kết</Button>
        <Pressable onPress={() => goTo('/authentication/login')}>
          <Text style={[styles.linkText, styles.centerText]}>Quay lại đăng nhập</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

export function SetupAccountScreen() {
  return (
    <Screen>
      <Title>Thiết lập tài khoản</Title>

      <View style={styles.avatar}>
        <Ionicons color={colors.placeholder} name="camera-outline" size={24} />
        <Text style={styles.avatarText}>IMG</Text>
      </View>

      <View style={styles.setupFields}>
        <Field label="Số điện thoại" placeholder="Nhập số điện thoại" />
        <Field label="Địa chỉ" placeholder="Nhập địa chỉ" />
        <Field label="Ngày sinh" placeholder="DD/MM/YYYY" />
      </View>

      <Button onPress={() => goTo('/job-seeker')}>Tiếp tục</Button>
    </Screen>
  );
}

export function OtpScreen() {
  return (
    <Screen>
      <Title>Xác thực OTP</Title>
      <Text style={styles.otpHelper}>Nhập mã OTP gồm 6 chữ số đã được gửi tới email của bạn.</Text>

      <View style={styles.otpRow}>
        {Array.from({ length: 6 }).map((_, index) => (
          <TextInput
            key={index}
            keyboardType="number-pad"
            maxLength={1}
            style={styles.otpBox}
            textAlign="center"
          />
        ))}
      </View>

      <Button onPress={() => goTo('/authentication/reset-password')}>Xác minh</Button>
      <Pressable onPress={() => goTo('/authentication/otp')} style={styles.bottomLink}>
        <Text style={styles.linkText}>Gửi lại mã OTP</Text>
      </Pressable>
    </Screen>
  );
}

export function ResetPasswordScreen() {
  return (
    <Screen>
      <Title>Đặt lại mật khẩu</Title>

      <View style={styles.resetFields}>
        <Field label="Mật khẩu mới" placeholder="Nhập mật khẩu mới" secureTextEntry />
        <Field label="Xác nhận mật khẩu" placeholder="Nhập lại mật khẩu" secureTextEntry />
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Yêu cầu bảo mật</Text>
        <Text style={styles.infoText}>Tối thiểu 8 ký tự, gồm chữ hoa, chữ thường và số.</Text>
      </View>

      <Button onPress={() => goTo('/authentication/login')}>Cập nhật mật khẩu</Button>
    </Screen>
  );
}

export function TermsScreen() {
  const terms = [
    'Sử dụng thông tin chính xác khi tạo hồ sơ.',
    'Không đăng nội dung sai lệch, lừa đảo hoặc gây hại.',
    'Tôn trọng ứng viên, nhà tuyển dụng và quy trình tuyển dụng.',
    'DevHunt có thể khóa tài khoản vi phạm điều khoản.',
    'Bạn chịu trách nhiệm với hoạt động trong tài khoản của mình.',
  ];

  return (
    <Screen top="compact">
      <Title style={styles.compactTitle}>Điều khoản sử dụng</Title>
      <Subtitle>Vui lòng đọc trước khi tiếp tục.</Subtitle>

      <View style={styles.termsBox}>
        {terms.map((term, index) => (
          <Text key={term} style={styles.termText}>
            {index + 1}. {term}
          </Text>
        ))}
      </View>

      <Button onPress={() => goTo('/authentication/privacy')}>Tôi đồng ý</Button>
    </Screen>
  );
}

export function PrivacyScreen() {
  return (
    <Screen top="compact">
      <Title style={styles.compactTitle}>Quyền riêng tư</Title>
      <Subtitle>Quản lý dữ liệu cá nhân và hoạt động của bạn.</Subtitle>

      <View style={styles.privacyCards}>
        <InfoCard
          body="Thông tin cá nhân chỉ dùng để hoàn thiện trải nghiệm tuyển dụng."
          title="Dữ liệu hồ sơ"
        />
        <InfoCard
          body="Hoạt động lưu việc và ứng tuyển giúp cá nhân hóa đề xuất."
          title="Dữ liệu hoạt động"
        />
        <InfoCard
          body="Bạn có thể cập nhật hoặc yêu cầu xóa dữ liệu khi cần."
          title="Quyền kiểm soát"
        />
      </View>

      <Button onPress={() => goTo('/authentication/setup-account')}>Tiếp tục</Button>
    </Screen>
  );
}

function InfoCard({ title, body }: { title: string; body: string }) {
  return (
    <View style={styles.smallCard}>
      <Text style={styles.smallCardTitle}>{title}</Text>
      <Text style={styles.smallCardText}>{body}</Text>
    </View>
  );
}

export function HomeScreen() {
  return (
    <Screen tone="soft">
      <View style={styles.homeMark}>
        <Ionicons color={colors.primary} name="briefcase" size={42} />
      </View>
      <Title style={styles.welcomeTitle}>DevHunt</Title>
      <Subtitle center>Giao diện tạm sau đăng nhập. Backend sẽ được nối ở bước tiếp theo.</Subtitle>
      <View style={styles.welcomeButton}>
        <Button onPress={() => goTo('/authentication')}>Quay về bắt đầu</Button>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.white,
  },
  softScreen: {
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
  },
  phoneFrame: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 360,
    minHeight: '100%',
    paddingHorizontal: 24,
    paddingTop: 58,
    paddingBottom: 40,
  },
  phoneFrameCompact: {
    paddingTop: 46,
  },
  phoneFrameWelcome: {
    paddingTop: 52,
  },
  welcomeLayout: {
    flex: 1,
    minHeight: 680,
  },
  logo: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    width: 120,
    height: 120,
    marginTop: 26,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 28,
    backgroundColor: colors.soft,
  },
  logoText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '500',
  },
  title: {
    color: colors.ink,
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 30,
  },
  compactTitle: {
    fontSize: 22,
    lineHeight: 28,
  },
  welcomeTitle: {
    marginTop: 44,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 8,
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  centerText: {
    textAlign: 'center',
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 48,
    borderRadius: 14,
    backgroundColor: colors.primary,
  },
  buttonActive: {
    backgroundColor: colors.primaryDark,
  },
  dangerButton: {
    backgroundColor: colors.danger,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
  disabledButton: {
    backgroundColor: colors.disabled,
  },
  buttonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '700',
  },
  darkButtonText: {
    color: colors.ink,
  },
  pressed: {
    opacity: 0.78,
  },
  welcomeButton: {
    alignSelf: 'center',
    width: 180,
    marginTop: 'auto',
    marginBottom: 96,
  },
  loginForm: {
    gap: 18,
    marginTop: 46,
  },
  field: {
    gap: 6,
  },
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
  },
  input: {
    height: 52,
    paddingHorizontal: 18,
    borderWidth: 2,
    borderColor: colors.line,
    borderRadius: 14,
    color: colors.ink,
    fontSize: 14,
  },
  forgotLink: {
    alignSelf: 'flex-end',
    marginTop: 12,
    marginBottom: 34,
  },
  linkText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
  },
  dividerText: {
    marginVertical: 24,
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
  },
  bottomLink: {
    alignItems: 'center',
    marginTop: 20,
  },
  registerFields: {
    gap: 6,
    marginTop: 60,
  },
  checks: {
    gap: 22,
    marginTop: 22,
    marginBottom: 30,
    paddingLeft: 2,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    minHeight: 24,
  },
  checkbox: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: colors.ink,
    borderRadius: 4,
  },
  checkboxChecked: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  checkLabel: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18,
  },
  roleCards: {
    gap: 26,
    marginTop: 76,
  },
  roleCard: {
    minHeight: 168,
    justifyContent: 'center',
    paddingHorizontal: 24,
    borderWidth: 2,
    borderColor: colors.line,
    borderRadius: 14,
    backgroundColor: colors.white,
  },
  roleCardSelected: {
    borderColor: colors.primary,
    backgroundColor: '#F0F9FF',
  },
  roleIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 44,
    height: 44,
    marginBottom: 18,
    borderRadius: 22,
    backgroundColor: '#E0F2FE',
  },
  roleIconSelected: {
    backgroundColor: colors.primary,
  },
  cardTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 24,
  },
  cardText: {
    marginTop: 10,
    maxWidth: 244,
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  forgotForm: {
    gap: 24,
    marginTop: 104,
  },
  avatar: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    width: 96,
    height: 96,
    marginTop: 74,
    borderRadius: 48,
    backgroundColor: colors.soft,
  },
  avatarText: {
    marginTop: 2,
    color: colors.placeholder,
    fontSize: 12,
    fontWeight: '600',
  },
  setupFields: {
    gap: 8,
    marginTop: 32,
    marginBottom: 44,
  },
  otpHelper: {
    marginTop: 42,
    color: colors.text,
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 40,
    marginBottom: 64,
  },
  otpBox: {
    width: 38,
    height: 48,
    borderWidth: 2,
    borderColor: colors.line,
    borderRadius: 8,
    color: colors.ink,
    fontSize: 18,
    fontWeight: '700',
  },
  resetFields: {
    gap: 8,
    marginTop: 60,
  },
  infoCard: {
    minHeight: 76,
    marginTop: 22,
    marginBottom: 46,
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 14,
    backgroundColor: colors.background,
  },
  infoTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 18,
  },
  infoText: {
    marginTop: 8,
    color: colors.muted,
    fontSize: 12,
    lineHeight: 16,
  },
  termsBox: {
    gap: 24,
    minHeight: 330,
    marginTop: 42,
    marginBottom: 46,
    paddingHorizontal: 18,
    paddingVertical: 24,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 14,
    backgroundColor: colors.background,
  },
  termText: {
    color: colors.text,
    fontSize: 12,
    lineHeight: 16,
  },
  privacyCards: {
    gap: 16,
    marginTop: 42,
    marginBottom: 40,
  },
  smallCard: {
    minHeight: 72,
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 14,
    backgroundColor: colors.background,
  },
  smallCardTitle: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 17,
  },
  smallCardText: {
    marginTop: 6,
    color: colors.muted,
    fontSize: 11,
    lineHeight: 15,
  },
  homeMark: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    width: 96,
    height: 96,
    marginTop: 72,
    borderRadius: 48,
    backgroundColor: colors.white,
  },
});
