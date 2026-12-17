"use client";
import CountUp from "react-countup";

export default function CounterUp({ number, className }: { number: number, className?: string }) {
  return (
    <CountUp
      end={number}
      enableScrollSpy
      duration={3}
      scrollSpyOnce
      className= {className}
    />
  );
}
