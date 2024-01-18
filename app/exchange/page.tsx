"use client";

import React from "react";
import clsx from "clsx";
import useExchange from '@/app/hooks/useExchange';
import ExchangeTable from "../components/exchange/ExchangeTable";
import GetCurrentUser from '@/app/actions/getCurrentUser';

export default function Exchange() {
  const { isOpen } = useExchange();
  return (
    <></>
  );
}
