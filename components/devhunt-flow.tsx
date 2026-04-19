import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { PropsWithChildren, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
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
  frame: '#475569',
  soft: '#E2E8F0',
  primary: '#2BB9F2',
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
  | '/home'
  | '/job-seeker';

function goTo(route: Route) {
  router.push(route);
}

function Screen({ children, tone = 'white' }: PropsWithChildren<{ tone?: 'white' | 'soft' }>) {
  return (
    <SafeAreaView style={[styles.safeArea, tone === 'soft' && styles.softScreen]}>
      <ScrollView
        bounces={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        persistentScrollbar
        scrollIndicatorInsets={{ right: 2 }}
        showsVerticalScrollIndicator>
        <View style={styles.phoneFrame}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Title({ children, style }: PropsWithChildren<{ style?: object }>) {
  return <Text style={[styles.title, style]}>{children}</Text>;
}

function Body({ children, center = false }: PropsWithChildren<{ center?: boolean }>) {
  return <Text style={[styles.body, center && styles.centerText]}>{children}</Text>;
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

  const buttonStyle = [
    styles.button,
    variant === 'danger' && styles.dangerButton,
    variant === 'secondary' && styles.secondaryButton,
    (variant === 'disabled' || disabled) && styles.disabledButton,
    active && styles.buttonActive,
    variant === 'danger' && active && styles.dangerButtonActive,
    variant === 'secondary' && active && styles.secondaryButtonActive,
  ];

  const labelStyle = [
    styles.buttonText,
    (variant === 'secondary' || variant === 'disabled' || disabled) && styles.darkButtonText,
    active && variant !== 'disabled' && styles.activeButtonText,
  ];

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
      style={({ pressed }) => [buttonStyle, pressed && !disabled && styles.pressed]}>
      <Text style={labelStyle}>{children}</Text>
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

function Card({ children, onPress }: PropsWithChildren<{ onPress?: () => void }>) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      {children}
    </Pressable>
  );
}

function CheckRow({ label, onPress }: { label: string; onPress: () => void }) {
  const [checked, setChecked] = useState(false);

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      onPress={() => setChecked((value) => !value)}
      style={styles.checkRow}>
      <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
        {checked ? <Ionicons color={colors.white} name="checkmark" size={16} /> : null}
      </View>
      <Pressable onPress={onPress} hitSlop={10}>
        <Text style={styles.checkLabel}>{label}</Text>
      </Pressable>
    </Pressable>
  );
}

export function WelcomeScreen() {
  return (
    <Screen tone="soft">
      <View style={styles.logo}>
        <Text style={styles.logoText}>Logo app</Text>
      </View>

      <Title style={styles.welcomeTitle}>Kết nối đúng việc làm{'\n'}Đúng người phù hợp</Title>
      <Body center>
        Khám phá cơ hội nghề nghiệp hoặc tìm ứng viên phù hợp trong một nền tảng duy nhất.
      </Body>

      <View style={styles.welcomeButton}>
        <Button onPress={() => goTo('/authentication/login')}>Bắt đầu</Button>
      </View>
    </Screen>
  );
}

export function RoleScreen() {
  return (
    <Screen>
      <Title>Bạn muốn sử dụng ứng dụng với vai trò nào?</Title>

      <View style={styles.roleCards}>
        <Card onPress={() => goTo('/authentication/terms')}>
          <Text style={styles.cardTitle}>Người tìm việc</Text>
          <Text style={styles.cardText}>Tìm việc phù hợp, lưu việc, ứng tuyển và theo dõi tiến trình.</Text>
        </Card>

        <Card onPress={() => goTo('/authentication/terms')}>
          <Text style={styles.cardTitle}>Nhà tuyển dụng</Text>
          <Text style={styles.cardText}>Đăng tin tuyển dụng, quản lý ứng viên và sàng lọc hồ sơ.</Text>
        </Card>
      </View>
    </Screen>
  );
}

export function LoginScreen() {
  return (
    <Screen>
      <Title>Đăng nhập</Title>
      <Text style={styles.subtitle}>Chào mừng bạn quay lại với DevHunt.</Text>

      <View style={styles.formLargeGap}>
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
        <Field label="Họ và tên" />
        <Field label="Email" />
        <Field label="Mật khẩu" secureTextEntry />
        <Field label="Xác nhận mật khẩu" secureTextEntry />
      </View>

      <View style={styles.checks}>
        <CheckRow label="Điều khoản sử dụng" onPress={() => goTo('/authentication/terms')} />
        <CheckRow label="Quyền và riêng tư" onPress={() => goTo('/authentication/privacy')} />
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
        <Text style={styles.avatarText}>IMG</Text>
      </View>

      <View style={styles.setupFields}>
        <Field label="Số điện thoại" />
        <Field label="Địa chỉ" />
        <Field label="Ngày sinh" />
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
        <Field label="Mật khẩu mới" secureTextEntry />
        <Field label="Xác nhận mật khẩu" secureTextEntry />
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
    <Screen>
      <Title>Điều khoản sử dụng</Title>
      <Text style={styles.subtitle}>Vui lòng đọc trước khi tiếp tục.</Text>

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
    <Screen>
      <Title>Quyền riêng tư</Title>

      <View style={styles.privacyCards}>
        <View style={styles.smallCard}>
          <Text style={styles.smallCardTitle}>Dữ liệu hồ sơ</Text>
          <Text style={styles.smallCardText}>Thông tin cá nhân chỉ dùng để hoàn thiện trải nghiệm tuyển dụng.</Text>
        </View>
        <View style={styles.smallCard}>
          <Text style={styles.smallCardTitle}>Dữ liệu hoạt động</Text>
          <Text style={styles.smallCardText}>Hoạt động lưu việc và ứng tuyển giúp cá nhân hóa đề xuất.</Text>
        </View>
        <View style={styles.smallCard}>
          <Text style={styles.smallCardTitle}>Quyền kiểm soát</Text>
          <Text style={styles.smallCardText}>Bạn có thể cập nhật hoặc yêu cầu xóa dữ liệu khi cần.</Text>
        </View>
      </View>

      <Button onPress={() => goTo('/authentication/setup-account')}>Tiếp tục</Button>
    </Screen>
  );
}

export function HomeScreen() {
  return (
    <Screen tone="soft">
      <View style={styles.homeMark}>
        <Ionicons color={colors.primary} name="briefcase" size={42} />
      </View>
      <Title style={styles.welcomeTitle}>DevHunt</Title>
      <Body center>Giao diện tạm sau đăng nhập. Backend sẽ được nối ở bước tiếp theo.</Body>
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
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  phoneFrame: {
    width: '100%',
    maxWidth: 360,
    minHeight: 780,
    paddingHorizontal: 24,
    paddingTop: 58,
    paddingBottom: 72,
    backgroundColor: 'transparent',
  },
  logo: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    width: 120,
    height: 120,
    marginTop: 18,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 28,
    backgroundColor: colors.soft,
  },
  logoText: {
    color: colors.frame,
    fontSize: 16,
    fontWeight: '500',
  },
  title: {
    color: colors.ink,
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 30,
  },
  welcomeTitle: {
    marginTop: 46,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 4,
    color: '#5C6B78',
    fontSize: 14,
    lineHeight: 22,
  },
  body: {
    marginTop: 24,
    color: colors.frame,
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
  welcomeButton: {
    marginTop: 200,
    alignSelf: 'center',
    width: 180,
  },
  dangerButton: {
    backgroundColor: colors.danger,
  },
  dangerButtonActive: {
    backgroundColor: '#DC2626',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
  secondaryButtonActive: {
    borderColor: colors.primary,
    backgroundColor: '#E0F2FE',
  },
  disabledButton: {
    backgroundColor: colors.disabled,
  },
  buttonActive: {
    backgroundColor: '#0EA5E9',
  },
  buttonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  darkButtonText: {
    color: colors.ink,
  },
  activeButtonText: {
    color: colors.white,
  },
  pressed: {
    opacity: 0.78,
  },
  roleCards: {
    gap: 26,
    marginTop: 48,
  },
  card: {
    minHeight: 168,
    justifyContent: 'center',
    paddingHorizontal: 24,
    borderWidth: 2,
    borderColor: colors.line,
    borderRadius: 14,
    backgroundColor: colors.white,
  },
  cardTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 24,
  },
  cardText: {
    marginTop: 12,
    maxWidth: 240,
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  formLargeGap: {
    gap: 18,
    marginTop: 44,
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
    marginBottom: 36,
  },
  linkText: {
    color: colors.frame,
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
  },
  dividerText: {
    marginVertical: 32,
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
  },
  bottomLink: {
    marginTop: 20,
    alignItems: 'center',
  },
  registerFields: {
    gap: 6,
    marginTop: 70,
  },
  checks: {
    gap: 22,
    marginTop: 22,
    marginBottom: 32,
    paddingLeft: 25,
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
  forgotForm: {
    gap: 24,
    marginTop: 96,
  },
  avatar: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    width: 96,
    height: 96,
    marginTop: 72,
    borderRadius: 48,
    backgroundColor: colors.soft,
  },
  avatarText: {
    color: colors.placeholder,
    fontSize: 12,
    fontWeight: '500',
  },
  setupFields: {
    gap: 8,
    marginTop: 34,
    marginBottom: 48,
  },
  otpHelper: {
    marginTop: 40,
    color: colors.frame,
    fontSize: 13,
    lineHeight: 17,
    textAlign: 'center',
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 32,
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
    marginTop: 54,
  },
  infoCard: {
    marginTop: 22,
    marginBottom: 46,
    paddingHorizontal: 14,
    paddingVertical: 14,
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
    marginTop: 34,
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
    marginTop: 50,
    marginBottom: 70,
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
    marginTop: 92,
    borderRadius: 48,
    backgroundColor: colors.white,
  },
});
