import { useEffect, useMemo, useRef, useState } from "react";

export type DemoOption = {
  id: string;
  label: string;
  responses: string[];
};

export type DemoScenario = {
  id: string;
  coach: string;
  prompt: string;
  options: DemoOption[];
};

type DemoMessage = {
  id: string;
  role: "assistant" | "user";
  text: string;
};

export function useTypingDemo(scenarios: DemoScenario[]) {
  const initialScenario = scenarios[0];
  const [activeId, setActiveId] = useState(initialScenario?.id ?? "");
  const [messages, setMessages] = useState<DemoMessage[]>(() =>
    initialScenario
      ? [{ id: "prompt", role: "assistant", text: initialScenario.prompt }]
      : [],
  );
  const [isTyping, setIsTyping] = useState(false);
  const timeoutsRef = useRef<number[]>([]);

  const activeScenario = useMemo(
    () => scenarios.find((scenario) => scenario.id === activeId),
    [activeId, scenarios],
  );

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((timeout) => window.clearTimeout(timeout));
      timeoutsRef.current = [];
    };
  }, []);

  const selectOption = (option: DemoOption) => {
    if (!activeScenario || isTyping) {
      return;
    }

    setIsTyping(true);
    setMessages((prev) => [
      ...prev,
      { id: `user-${option.id}`, role: "user", text: option.label },
    ]);

    option.responses.forEach((line, index) => {
      const timeoutId = window.setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { id: `assistant-${option.id}-${index}`, role: "assistant", text: line },
        ]);
        if (index === option.responses.length - 1) {
          setIsTyping(false);
        }
      }, 500 + index * 700);
      timeoutsRef.current.push(timeoutId);
    });
  };

  const changeScenario = (scenarioId: string) => {
    const nextScenario = scenarios.find((scenario) => scenario.id === scenarioId);
    if (!nextScenario) {
      return;
    }
    timeoutsRef.current.forEach((timeout) => window.clearTimeout(timeout));
    timeoutsRef.current = [];
    setActiveId(scenarioId);
    setMessages([{ id: "prompt", role: "assistant", text: nextScenario.prompt }]);
    setIsTyping(false);
  };

  return {
    activeScenario,
    messages,
    isTyping,
    selectOption,
    changeScenario,
  };
}
