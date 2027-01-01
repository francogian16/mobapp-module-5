/**
 * Small building blocks shared by every screen. All of them are made from the
 * core components from Module 2, so they are worth reading.
 *
 * State uses aria-checked, aria-disabled and so on. They do the same job as
 * accessibilityState from Module 2, and they also work in the browser.
 */
import Ionicons from '@expo/vector-icons/Ionicons';
import { useState, type ReactNode } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
  type StyleProp,
  type TextProps,
  type ViewStyle,
} from 'react-native';

import { colors, spacing } from '@/constants/theme';

export function Title({ style, ...props }: TextProps) {
  return <Text accessibilityRole="header" style={[styles.title, style]} {...props} />;
}

export function Heading({ style, ...props }: TextProps) {
  return <Text accessibilityRole="header" style={[styles.heading, style]} {...props} />;
}

export function Body({ style, ...props }: TextProps) {
  return <Text style={[styles.body, style]} {...props} />;
}

export function Caption({ style, ...props }: TextProps) {
  return <Text style={[styles.caption, style]} {...props} />;
}

type ButtonProps = {
  label: string;
  onPress: () => void;
  kind?: 'primary' | 'secondary';
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({ label, onPress, kind = 'primary', disabled, style }: ButtonProps) {
  const secondary = kind === 'secondary';
  return (
    <Pressable
      accessibilityRole="button"
      aria-disabled={!!disabled}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.buttonSecondary,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}>
      <Text style={[styles.buttonText, secondary && styles.buttonTextSecondary]}>{label}</Text>
    </Pressable>
  );
}

/** Code sample. Long lines scroll sideways instead of wrapping. */
export function Code({ children }: { children: string }) {
  return (
    <ScrollView
      horizontal
      style={styles.code}
      contentContainerStyle={styles.codeContent}
      accessibilityLabel="Code sample">
      <Text selectable style={styles.codeText}>
        {children.trim()}
      </Text>
    </ScrollView>
  );
}

export function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.note}>
      <Text style={styles.noteTitle}>{title}</Text>
      <Body>{children}</Body>
    </View>
  );
}

/** Pass or fail message: icon + words + color, never color alone. */
export function Result({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <View style={[styles.result, !ok && styles.resultBad]} accessibilityLiveRegion="polite">
      <Ionicons
        name={ok ? 'checkmark-circle' : 'alert-circle'}
        size={22}
        color={ok ? colors.green : colors.danger}
      />
      <Text style={[styles.resultText, !ok && { color: colors.danger }]}>{children}</Text>
    </View>
  );
}

type OptionsProps<T extends string> = {
  label: string;
  options: readonly T[];
  /** undefined means nothing is picked yet. */
  value: T | undefined;
  onChange: (value: T) => void;
};

/** One choice out of several, shown as wrapping chips. */
export function Options<T extends string>({ label, options, value, onChange }: OptionsProps<T>) {
  return (
    <View style={styles.control} accessibilityRole="radiogroup" accessibilityLabel={label}>
      <Text style={styles.controlLabel}>{label}</Text>
      <View style={styles.chips}>
        {options.map((option) => {
          const active = option === value;
          return (
            <Pressable
              key={option}
              accessibilityRole="radio"
              aria-checked={active}
              onPress={() => onChange(option)}
              style={[styles.chip, active && styles.chipActive]}>
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{option}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

type StepperProps = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
};

export function Stepper({ label, value, onChange, min = 0, max = 100, step = 1 }: StepperProps) {
  const change = (by: number) =>
    onChange(Math.min(max, Math.max(min, Number((value + by).toFixed(2)))));
  return (
    <View style={styles.row}>
      <Text style={[styles.controlLabel, styles.fill]}>{label}</Text>
      <StepButton icon="remove" label={`Decrease ${label}`} disabled={value <= min} onPress={() => change(-step)} />
      <Text style={styles.stepValue} accessibilityLiveRegion="polite">
        {value}
      </Text>
      <StepButton icon="add" label={`Increase ${label}`} disabled={value >= max} onPress={() => change(step)} />
    </View>
  );
}

type StepButtonProps = {
  icon: 'add' | 'remove';
  label: string;
  disabled: boolean;
  onPress: () => void;
};

function StepButton({ icon, label, disabled, onPress }: StepButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      aria-disabled={disabled}
      disabled={disabled}
      onPress={onPress}
      style={[styles.stepButton, disabled && styles.disabled]}>
      <Ionicons name={icon} size={22} color={colors.forest} />
    </Pressable>
  );
}

type ToggleProps = { label: string; value: boolean; onChange: (value: boolean) => void };

export function Toggle({ label, value, onChange }: ToggleProps) {
  return (
    <View style={styles.row}>
      <Text style={[styles.controlLabel, styles.fill]}>{label}</Text>
      <Switch
        accessibilityLabel={label}
        value={value}
        onValueChange={onChange}
        trackColor={{ true: colors.green, false: '#8A9A91' }}
        thumbColor="#FFFFFF"
      />
    </View>
  );
}

/** A tappable row that opens to show more. */
export function Reveal({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <View style={styles.reveal}>
      <Pressable
        accessibilityRole="button"
        aria-expanded={open}
        onPress={() => setOpen(!open)}
        style={styles.revealHeader}>
        <Text style={styles.revealTitle}>{title}</Text>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={20} color={colors.green} />
      </Pressable>
      {open && <View style={styles.revealBody}>{children}</View>}
    </View>
  );
}

/** The dashed frame that marks "this part is live output". */
export function Stage({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.stage, style]}>{children}</View>;
}

const mono = Platform.select({ ios: 'Menlo', default: 'monospace' });

const styles = StyleSheet.create({
  title: { fontSize: 26, lineHeight: 32, fontWeight: '700', color: colors.forest },
  heading: { fontSize: 19, lineHeight: 25, fontWeight: '700', color: colors.forest },
  body: { fontSize: 16, lineHeight: 24, color: colors.text },
  caption: { fontSize: 14, lineHeight: 20, color: colors.muted },
  button: {
    minHeight: 48,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: colors.forest,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.forest,
  },
  buttonSecondary: { backgroundColor: colors.surface, borderColor: colors.green },
  buttonText: { fontSize: 16, fontWeight: '600', color: '#FFFFFF', textAlign: 'center' },
  buttonTextSecondary: { color: colors.forest },
  pressed: { opacity: 0.75 },
  disabled: { opacity: 0.4 },
  code: { backgroundColor: colors.code, borderRadius: 10, flexGrow: 0 },
  codeContent: { padding: spacing.md },
  codeText: { fontFamily: mono, fontSize: 13, lineHeight: 20, color: colors.codeText },
  note: { backgroundColor: colors.mint, borderRadius: 10, padding: spacing.md, gap: spacing.xs },
  noteTitle: { fontSize: 15, fontWeight: '700', color: colors.forest },
  result: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: 12,
    borderRadius: 10,
    backgroundColor: colors.mint,
  },
  resultBad: { backgroundColor: colors.dangerSoft },
  resultText: { flex: 1, fontSize: 15, lineHeight: 21, color: colors.forest },
  control: { gap: spacing.sm },
  controlLabel: { fontSize: 15, fontWeight: '600', color: colors.text },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: colors.chip,
  },
  chipActive: { backgroundColor: colors.green },
  chipText: { fontSize: 15, color: colors.forest },
  chipTextActive: { color: '#FFFFFF', fontWeight: '700' },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, minHeight: 48 },
  fill: { flex: 1 },
  stepValue: { minWidth: 40, textAlign: 'center', fontSize: 16, fontWeight: '700', color: colors.text },
  stepButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: colors.chip,
  },
  reveal: { borderRadius: 10, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  revealHeader: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
  },
  revealTitle: { flex: 1, fontSize: 16, lineHeight: 22, fontWeight: '600', color: colors.forest },
  revealBody: { paddingHorizontal: spacing.md, paddingBottom: spacing.md, gap: spacing.sm },
  stage: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.green,
    borderRadius: 10,
    padding: 12,
    backgroundColor: colors.surface,
  },
});
