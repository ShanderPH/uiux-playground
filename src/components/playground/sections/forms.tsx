"use client";

import { AtSign, Lock, Search } from "lucide-react";
import { type FormEvent, useState } from "react";
import { type ButtonState, StatefulButton } from "@/components/motion/button/stateful";
import { Checkbox } from "@/components/motion/checkbox";
import {
  ColorPicker,
  ColorPickerAlpha,
  ColorPickerArea,
  ColorPickerHexInput,
  ColorPickerHue,
  ColorPickerPreset,
  ColorPickerPresets,
} from "@/components/motion/color-picker";
import { Input } from "@/components/motion/input";
import { OTPInput, type OTPStatus } from "@/components/motion/otp-input";
import { RangeSlider } from "@/components/motion/range-slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/motion/select";
import { Switch } from "@/components/motion/switch";
import { toast } from "@/components/motion/animated-toast-stack";
import { Demo, PlaygroundSection } from "@/components/playground/demo";

function InputDemo() {
  const [email, setEmail] = useState("");
  const invalid = email.length > 0 && !/^\S+@\S+\.\S+$/.test(email);
  return (
    <div className="grid w-full max-w-sm gap-4">
      <Input label="Buscar" placeholder="Digite para buscar…" leftIcon={<Search className="size-4" />} />
      <Input
        label="E-mail"
        placeholder="voce@exemplo.com"
        value={email}
        onChange={setEmail}
        leftIcon={<AtSign className="size-4" />}
        error={invalid ? "Formato de e-mail inválido" : undefined}
        success={email.length > 0 && !invalid}
        reserveErrorLine
      />
      <Input label="Senha (desabilitado)" type="password" disabled leftIcon={<Lock className="size-4" />} />
    </div>
  );
}

function SelectDemo() {
  const [value, setValue] = useState<string | undefined>();
  return (
    <div className="grid w-full max-w-xs gap-3">
      <Select value={value} onValueChange={setValue}>
        <SelectTrigger>
          <SelectValue placeholder="Escolha um framework" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="next">Next.js</SelectItem>
          <SelectItem value="remix">React Router</SelectItem>
          <SelectItem value="astro">Astro</SelectItem>
          <SelectItem value="vite">Vite</SelectItem>
          <SelectItem value="angular" disabled>
            Angular (indisponível)
          </SelectItem>
        </SelectContent>
      </Select>
      <Select disabled>
        <SelectTrigger>
          <SelectValue placeholder="Desabilitado" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="x">x</SelectItem>
        </SelectContent>
      </Select>
      <p className="font-mono text-xs text-muted-foreground">value={value ?? "—"}</p>
    </div>
  );
}

function TogglesDemo() {
  const [notify, setNotify] = useState(true);
  const [beta, setBeta] = useState(false);
  const [items, setItems] = useState({ email: true, push: false, sms: false });
  const all = Object.values(items).every(Boolean);
  const some = Object.values(items).some(Boolean);

  return (
    <div className="grid w-full max-w-sm gap-5">
      <div className="grid gap-3">
        <Switch checked={notify} onCheckedChange={setNotify} label="Notificações" />
        <Switch checked={beta} onCheckedChange={setBeta} label="Recursos beta" />
        <Switch checked={false} onCheckedChange={() => {}} label="Desabilitado" disabled />
      </div>
      <div className="grid gap-2 border-t border-border pt-4">
        <Checkbox
          checked={all}
          indeterminate={some && !all}
          onCheckedChange={(c) => setItems({ email: c, push: c, sms: c })}
          label="Todos os canais"
          labels={{ checked: "Selecionado", indeterminate: "Parcialmente selecionado" }}
        />
        <div className="grid gap-2 pl-6">
          {(Object.keys(items) as (keyof typeof items)[]).map((k) => (
            <Checkbox
              key={k}
              checked={items[k]}
              onCheckedChange={(c) => setItems((prev) => ({ ...prev, [k]: c }))}
              label={k.toUpperCase()}
            />
          ))}
        </div>
      </div>
      <p className="font-mono text-xs text-muted-foreground">
        notify={String(notify)} · beta={String(beta)} · canais=
        {Object.entries(items)
          .filter(([, v]) => v)
          .map(([k]) => k)
          .join(",") || "nenhum"}
      </p>
    </div>
  );
}

function RangeDemo() {
  const [volume, setVolume] = useState(40);
  const [price, setPrice] = useState(250);
  return (
    <div className="grid w-full max-w-sm gap-6">
      <div className="grid gap-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Volume</span>
          <span className="font-mono tabular-nums">{volume}%</span>
        </div>
        <RangeSlider
          value={volume}
          onValueChange={setVolume}
          step={10}
          aria-label="Volume"
          formatValueText={(v) => `${v}%`}
        />
      </div>
      <div className="grid gap-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Orçamento</span>
          <span className="font-mono tabular-nums">R$ {price}</span>
        </div>
        <RangeSlider
          value={price}
          onValueChange={setPrice}
          min={0}
          max={1000}
          step={50}
          showTicks={false}
          aria-label="Orçamento"
          formatValueText={(v) => `R$ ${v}`}
        />
      </div>
      <RangeSlider defaultValue={60} disabled aria-label="Desabilitado" />
    </div>
  );
}

function OTPDemo() {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<OTPStatus>("idle");
  return (
    <div className="grid justify-items-center gap-3">
      <OTPInput
        length={6}
        value={value}
        onChange={(v) => {
          setValue(v);
          setStatus("idle");
        }}
        onComplete={(v) => setStatus(v === "123456" ? "success" : "error")}
        status={status}
        label="Código de verificação"
        hint="Dica: o código correto é 123456"
        successMessage="Código verificado"
        errorMessage="Código incorreto"
      />
      <p className="font-mono text-xs text-muted-foreground">
        value=&quot;{value}&quot; · status={status}
      </p>
    </div>
  );
}

const PRESETS = ["#f26b3a", "#14b8a6", "#8b5cf6", "#84cc16", "#0ea5e9", "#171717"];

function ColorDemo() {
  const [color, setColor] = useState("#f26b3a");
  return (
    <div className="grid w-full max-w-xs gap-4">
      <ColorPicker value={color} onValueChange={setColor} aria-label="Seletor de cor" className="grid gap-3">
        <ColorPickerArea className="h-36 rounded-lg" />
        <ColorPickerHue />
        <ColorPickerAlpha />
        <ColorPickerHexInput />
        <ColorPickerPresets>
          {PRESETS.map((p) => (
            <ColorPickerPreset key={p} value={p} />
          ))}
        </ColorPickerPresets>
      </ColorPicker>
      <div className="flex items-center gap-3 rounded-lg border border-border p-2">
        <span className="size-8 rounded-md border border-border" style={{ background: color }} />
        <span className="font-mono text-xs">{color}</span>
      </div>
    </div>
  );
}

const ROLES = [
  { value: "designer", label: "Designer" },
  { value: "frontend", label: "Frontend" },
  { value: "fullstack", label: "Fullstack" },
  { value: "pm", label: "Produto" },
];

function SettingsFormDemo() {
  const [name, setName] = useState("Ana Souza");
  const [email, setEmail] = useState("ana@exemplo.com");
  const [role, setRole] = useState<string | undefined>("frontend");
  const [publicProfile, setPublicProfile] = useState(true);
  const [newsletter, setNewsletter] = useState(false);
  const [terms, setTerms] = useState(false);
  const [experience, setExperience] = useState(4);
  const [state, setState] = useState<ButtonState>("idle");

  const nameError = name.trim().length < 2 ? "Informe ao menos 2 caracteres" : undefined;
  const emailError = !/^\S+@\S+\.\S+$/.test(email) ? "E-mail inválido" : undefined;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (state !== "idle") return;
    if (nameError || emailError || !role || !terms) {
      setState("error");
      toast.error("Revise o formulário", {
        description: !terms ? "Aceite os termos para continuar." : "Há campos inválidos.",
      });
      setTimeout(() => setState("idle"), 1600);
      return;
    }
    setState("loading");
    setTimeout(() => {
      setState("success");
      toast.success("Perfil atualizado", {
        description: `${name} · ${ROLES.find((r) => r.value === role)?.label} · ${experience} anos`,
      });
      setTimeout(() => setState("idle"), 1600);
    }, 1200);
  };

  return (
    <form onSubmit={onSubmit} className="grid w-full max-w-2xl gap-6 rounded-xl border border-border bg-background p-6">
      <div>
        <h4 className="text-lg font-semibold">Configurações do perfil</h4>
        <p className="text-sm text-muted-foreground">Atualize suas informações públicas e preferências.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Nome" value={name} onChange={setName} error={nameError} reserveErrorLine />
        <Input label="E-mail" type="email" value={email} onChange={setEmail} error={emailError} reserveErrorLine />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <span className="text-sm font-medium">Função</span>
          <Select value={role} onValueChange={setRole}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent>
              {ROLES.map((r) => (
                <SelectItem key={r.value} value={r.value}>
                  {r.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <div className="flex justify-between text-sm">
            <span className="font-medium">Experiência</span>
            <span className="font-mono tabular-nums text-muted-foreground">{experience} anos</span>
          </div>
          <RangeSlider
            value={experience}
            onValueChange={setExperience}
            min={0}
            max={15}
            step={1}
            showTicks={false}
            aria-label="Anos de experiência"
            formatValueText={(v) => `${v} anos`}
          />
        </div>
      </div>
      <div className="grid gap-3 border-t border-border pt-4">
        <Switch checked={publicProfile} onCheckedChange={setPublicProfile} label="Perfil público" />
        <Switch checked={newsletter} onCheckedChange={setNewsletter} label="Receber newsletter" />
        <Checkbox
          checked={terms}
          onCheckedChange={setTerms}
          label="Aceito os termos de uso"
          description="Obrigatório para salvar."
        />
      </div>
      <div className="flex justify-end">
        <StatefulButton
          type="submit"
          state={state}
          loadingText="Salvando"
          successText="Salvo"
          errorText="Revise os campos"
        >
          Salvar perfil
        </StatefulButton>
      </div>
    </form>
  );
}

export function FormsSection() {
  return (
    <PlaygroundSection id="forms">
      <Demo
        id="input"
        useCases={[
          "Digitar um e-mail inválido mostra erro; válido mostra sucesso",
          "Linha de erro reservada evita salto de layout",
          "Campo desabilitado não recebe foco",
          "Label clicável foca o campo",
        ]}
      >
        <InputDemo />
      </Demo>
      <Demo
        id="select"
        useCases={[
          "Abrir com Enter/Espaço e navegar com setas",
          "Esc fecha e devolve o foco ao gatilho",
          "Item desabilitado não pode ser escolhido",
          "Popover reposiciona perto da borda da tela",
        ]}
      >
        <SelectDemo />
      </Demo>
      <Demo
        id="toggles"
        useCases={[
          "Espaço alterna Switch e Checkbox focados",
          "Marcar parte dos canais deixa o pai indeterminado",
          "Pai marca/desmarca todos os filhos",
          "Desabilitado ignora clique",
        ]}
      >
        <TogglesDemo />
      </Demo>
      <Demo
        id="range-slider"
        useCases={[
          "Arrastar o thumb e conferir snap no step",
          "Setas do teclado incrementam pelo step",
          "Leitor de tela anuncia valor com unidade (formatValueText)",
          "Slider desabilitado não responde",
        ]}
      >
        <RangeDemo />
      </Demo>
      <Demo
        id="otp-input"
        useCases={[
          "Colar 123456 preenche tudo e dispara sucesso",
          "Código errado mostra estado de erro",
          "Backspace volta para o dígito anterior",
          "Só aceita dígitos",
        ]}
      >
        <OTPDemo />
      </Demo>
      <Demo
        id="color-picker"
        useCases={[
          "Arrastar na área de saturação/brilho",
          "Setas do teclado na área e no hue",
          "Digitar hex válido/inválido no campo",
          "Preset aplica cor e anima o indicador",
        ]}
      >
        <ColorDemo />
      </Demo>
      <Demo
        id="form-use-case"
        span
        useCases={[
          "Salvar com campos inválidos → botão em erro + toast de erro",
          "Salvar sem aceitar termos → toast pedindo aceite",
          "Salvar válido → loading → sucesso + toast com resumo",
          "Fluxo completo usando só teclado (Tab/Shift+Tab/Enter)",
          "Alternar tema e paleta com o formulário preenchido",
        ]}
      >
        <SettingsFormDemo />
      </Demo>
    </PlaygroundSection>
  );
}
