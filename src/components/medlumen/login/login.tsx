"use client";

import { AlertCircle, ArrowRight, Check, Eye, EyeOff, Info, KeyRound, Loader2, Lock, Mail, X } from "lucide-react";
import Link from "next/link";
import { type ComponentProps, type FormEvent, type ReactNode, type RefObject, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { BrandMark, Wordmark } from "../shared/brand";
import { ThemeSwitch } from "../shared/theme-switch";
import { useMediaQuery, usePrefersReducedMotion } from "../shared/use-media-query";
import { FacebookIcon, GoogleIcon } from "./brand-icons";
import { LoginRings } from "./rings";

type Status = "idle" | "loading" | "success" | "error";
type Mode = "password" | "code";
type Notice = { tone: "info" | "success"; text: string; landingLink?: boolean };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Typing this address simulates a rejected sign-in (spec §4). */
const FAILING_EMAIL = "erro@medlumen.com.br";
const LOADING_MS = 900;
const ERROR_RESET_MS = 1600;

/** Damped pointer parallax (lerp 0.05, ±14/±10 px) on fine pointers only. */
function usePortalParallax(portal: RefObject<HTMLDivElement | null>) {
  const reduced = usePrefersReducedMotion();
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  useEffect(() => {
    const element = portal.current;
    if (!element) return;
    if (reduced || !fine) {
      element.style.setProperty("--tx", "0px");
      element.style.setProperty("--ty", "0px");
      return;
    }
    let frame = 0;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    const step = () => {
      x += (targetX - x) * 0.05;
      y += (targetY - y) * 0.05;
      element.style.setProperty("--tx", `${(x * -14).toFixed(2)}px`);
      element.style.setProperty("--ty", `${(y * -10).toFixed(2)}px`);
      frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.001 ? requestAnimationFrame(step) : 0;
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      targetX = (event.clientX / window.innerWidth) * 2 - 1;
      targetY = (event.clientY / window.innerHeight) * 2 - 1;
      if (!frame && !document.hidden) frame = requestAnimationFrame(step);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, [portal, reduced, fine]);
}

function Field({
  id,
  label,
  icon,
  error,
  trailing,
  inputRef,
  ...input
}: {
  id: string;
  label: string;
  icon: ReactNode;
  error?: string;
  trailing?: ReactNode;
  inputRef: RefObject<HTMLInputElement | null>;
} & Omit<ComponentProps<"input">, "id" | "ref">) {
  const errorId = `${id}-error`;
  return (
    <div className="ml-field">
      <label htmlFor={id} className="ml-field-label">
        {label}
      </label>
      <div className="ml-field-control">
        <span className="ml-field-icon" aria-hidden="true">
          {icon}
        </span>
        <input
          ref={inputRef}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn("ml-input", trailing ? "pr-12" : "pr-4")}
          {...input}
        />
        {trailing}
      </div>
      <p id={errorId} className="ml-field-error">
        {error}
      </p>
    </div>
  );
}

export function MedLumenLogin() {
  const base = useId();
  const portal = useRef<HTMLDivElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const codeRef = useRef<HTMLInputElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);
  const timers = useRef<number[]>([]);
  const toastTimer = useRef(0);
  /** Bumped per submit and on hide: a timer only acts on the attempt that scheduled it. */
  const attempt = useRef(0);

  const [hovering, setHovering] = useState(false);
  const [mode, setMode] = useState<Mode>("password");
  const [codeSent, setCodeSent] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; code?: string }>({});
  const [status, setStatus] = useState<Status>("idle");
  const [authError, setAuthError] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);

  usePortalParallax(portal);

  // Cache Components hides this route with <Activity> instead of unmounting it.
  // On hide (and unmount): drop pending timers and return to a fresh, unlocked
  // form; keep only the typed e-mail and the chosen mode. Idempotent, so the
  // extra cleanup Strict Mode runs in development is harmless.
  useLayoutEffect(
    () => () => {
      for (const timer of timers.current) window.clearTimeout(timer);
      timers.current = [];
      window.clearTimeout(toastTimer.current);
      attempt.current += 1;
      setStatus("idle");
      setErrors({});
      setAuthError(false);
      setNotice(null);
      setCodeSent(false);
      setPassword("");
      setCode("");
      setShowPassword(false);
      setHovering(false);
    },
    [],
  );

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  const announce = (next: Notice, autoHide = true) => {
    window.clearTimeout(toastTimer.current);
    setNotice(next);
    if (autoHide) toastTimer.current = window.setTimeout(() => setNotice(null), 5000);
  };

  const busy = status === "loading" || status === "success";
  const needsCode = mode === "code" && codeSent;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    const next: typeof errors = {};
    if (!EMAIL.test(email.trim())) next.email = "Informe um e-mail válido.";
    if (mode === "password" && !password) next.password = "Digite sua senha para continuar.";
    if (needsCode && !/^\d{6}$/.test(code)) next.code = "Digite os 6 números do código.";
    setErrors(next);
    setAuthError(false);
    if (next.email) return emailRef.current?.focus();
    if (next.password) return passwordRef.current?.focus();
    if (next.code) return codeRef.current?.focus();

    // Inputs are disabled while loading: keep focus on the submit button.
    submitRef.current?.focus();
    setStatus("loading");
    const current = (attempt.current += 1);
    const isCurrent = () => attempt.current === current;
    later(() => {
      if (!isCurrent()) return;
      if (mode === "code" && !codeSent) {
        setStatus("idle");
        setCodeSent(true);
        announce({ tone: "info", text: "Código simulado: digite quaisquer 6 números. Nenhum e-mail foi enviado." });
        requestAnimationFrame(() => codeRef.current?.focus());
        return;
      }
      if (email.trim().toLowerCase() === FAILING_EMAIL) {
        setStatus("error");
        setAuthError(true);
        requestAnimationFrame(() => {
          const field = mode === "password" ? passwordRef.current : codeRef.current;
          field?.focus();
          field?.select();
        });
        // Only this attempt's error returns to idle; a retry owns its own state.
        later(() => {
          if (isCurrent()) setStatus("idle");
        }, ERROR_RESET_MS);
        return;
      }
      setStatus("success");
      announce({ tone: "success", text: "Login simulado com sucesso. Este é um protótipo local.", landingLink: true }, false);
    }, LOADING_MS);
  };

  const switchMode = () => {
    setMode(mode === "password" ? "code" : "password");
    setCodeSent(false);
    setCode("");
    setErrors({});
    setAuthError(false);
  };

  const submitLabel = mode === "code" && !codeSent ? "Enviar código" : "Entrar";
  const buttonContent: Record<Status, ReactNode> = {
    idle: (
      <>
        {submitLabel}
        <ArrowRight aria-hidden="true" className="size-4" />
      </>
    ),
    loading: (
      <>
        <Loader2 aria-hidden="true" className="ml-spin size-4" />
        Entrando...
      </>
    ),
    success: (
      <>
        <Check aria-hidden="true" className="size-4" />
        Acesso liberado
      </>
    ),
    error: (
      <>
        <X aria-hidden="true" className="size-4" />
        Tentar novamente
      </>
    ),
  };

  return (
    <div className="ml-login" data-hovering={hovering || undefined}>
      <div ref={portal} className="ml-login-portal" aria-hidden="true">
        <div className="ml-login-glow" />
        <LoginRings />
      </div>

      <header className="ml-login-top">
        <Link href="/medlumen" className="ml-brand-link" aria-label="MedLumen, página inicial">
          <BrandMark className="size-7 shrink-0" />
          <Wordmark />
        </Link>
        <div className="flex items-center gap-1 sm:gap-3">
          <ThemeSwitch />
          <p className="ml-login-join">
            Novo no MedLumen?
            <Link href="/medlumen#metodo" className="ml-text-link">
              Ver como funciona
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </p>
          <Link href="/medlumen" className="ml-text-link sm:hidden">
            Início
          </Link>
        </div>
      </header>

      <main className="ml-login-main">
        <div className="ml-login-card">
          <span className="ml-login-mark" aria-hidden="true">
            <BrandMark className="size-6" />
          </span>
          <h1 className="ml-login-title">Bem-vindo de volta.</h1>
          <p className="ml-login-sub">Retome seu plantão de estudos.</p>

          <form noValidate onSubmit={submit} aria-busy={status === "loading"} className="ml-login-form">
            <Field
              id={`${base}-email`}
              inputRef={emailRef}
              label="E-mail"
              icon={<Mail className="size-[18px]" />}
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="voce@exemplo.com.br"
              value={email}
              disabled={busy}
              error={errors.email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (errors.email) setErrors({ ...errors, email: undefined });
                if (authError) setAuthError(false);
              }}
            />

            {mode === "password" ? (
              <Field
                id={`${base}-password`}
                inputRef={passwordRef}
                label="Senha"
                icon={<Lock className="size-[18px]" />}
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Digite sua senha"
                value={password}
                disabled={busy}
                error={errors.password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (errors.password) setErrors({ ...errors, password: undefined });
                }}
                trailing={
                  <button
                    type="button"
                    className="ml-field-toggle"
                    aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                    aria-pressed={showPassword}
                    aria-controls={`${base}-password`}
                    disabled={busy}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff aria-hidden="true" className="size-[18px]" /> : <Eye aria-hidden="true" className="size-[18px]" />}
                  </button>
                }
              />
            ) : (
              codeSent && (
                <Field
                  id={`${base}-code`}
                  inputRef={codeRef}
                  label="Código de 6 dígitos"
                  icon={<KeyRound className="size-[18px]" />}
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]*"
                  maxLength={6}
                  placeholder="000000"
                  value={code}
                  disabled={busy}
                  error={errors.code}
                  onChange={(event) => {
                    setCode(event.target.value.replace(/\D/g, "").slice(0, 6));
                    if (errors.code) setErrors({ ...errors, code: undefined });
                  }}
                />
              )
            )}

            {mode === "password" && (
              <div className="-mt-1 flex justify-end">
                <button
                  type="button"
                  className="ml-text-link"
                  disabled={busy}
                  onClick={() =>
                    announce({
                      tone: "info",
                      text: "Recuperação de senha indisponível neste protótipo. Você pode testar a entrada com código por e-mail.",
                    })
                  }
                >
                  Esqueci minha senha
                </button>
              </div>
            )}

            {authError && (
              <div role="alert" className="ml-auth-alert">
                <AlertCircle aria-hidden="true" className="size-[18px] shrink-0 text-destructive" />
                <p>
                  {mode === "code"
                    ? "E-mail ou código incorretos. Confira os dados e tente novamente."
                    : "E-mail ou senha incorretos. Confira os dados e tente novamente."}
                </p>
              </div>
            )}

            <button
              ref={submitRef}
              type="submit"
              className="ml-button ml-button-primary ml-submit"
              data-state={status}
              aria-disabled={busy || undefined}
              onPointerEnter={() => setHovering(true)}
              onPointerLeave={() => setHovering(false)}
            >
              <span key={status} className="ml-submit-label">
                {buttonContent[status]}
              </span>
            </button>
          </form>

          <div className="ml-divider">
            <span>ou</span>
          </div>

          <div className="grid gap-2.5">
            <button
              type="button"
              className="ml-button ml-button-outline ml-oauth"
              disabled={busy}
              onClick={() =>
                announce({ tone: "info", text: "Entrada com Google simulada. Nenhuma conta foi acessada neste protótipo." })
              }
            >
              <GoogleIcon />
              Continuar com Google
            </button>
            <button
              type="button"
              className="ml-button ml-button-outline ml-oauth"
              disabled={busy}
              onClick={() =>
                announce({ tone: "info", text: "Entrada com Facebook simulada. Nenhuma conta foi acessada neste protótipo." })
              }
            >
              <FacebookIcon />
              Continuar com Facebook
            </button>
          </div>

          <p className="mt-5 text-center">
            <button type="button" className="ml-text-link" disabled={busy} onClick={switchMode}>
              {mode === "password" ? "Prefere entrar com código por e-mail?" : "Prefere entrar com senha?"}
            </button>
          </p>
        </div>
      </main>

      <footer className="ml-login-foot">
        <span>Seu próximo plantão começa aqui.</span>
        <nav aria-label="Informações legais" className="flex items-center gap-4">
          <button
            type="button"
            className="ml-text-link"
            onClick={() => announce({ tone: "info", text: "Os Termos de uso ainda serão definidos. Este é um protótipo de interface." })}
          >
            Termos
          </button>
          <button
            type="button"
            className="ml-text-link"
            onClick={() =>
              announce({ tone: "info", text: "A Política de privacidade ainda será definida. Este protótipo não coleta dados." })
            }
          >
            Privacidade
          </button>
        </nav>
      </footer>

      <div className="ml-toast-region" role="status" aria-live="polite">
        {notice && (
          <div className={cn("ml-toast", notice.tone === "success" && "ml-toast-success")}>
            {notice.tone === "success" ? (
              <Check aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-success" />
            ) : (
              <Info aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-[var(--ml-tide)]" />
            )}
            <p className="flex-1">
              {notice.text}
              {notice.landingLink && (
                <>
                  {" "}
                  <Link href="/medlumen" className="ml-text-link">
                    Voltar para a landing
                  </Link>
                </>
              )}
            </p>
            <button type="button" className="ml-toast-close" aria-label="Fechar aviso" onClick={() => setNotice(null)}>
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
