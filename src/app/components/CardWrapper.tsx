"use client";

type Props = {
  children: React.ReactNode;
};

const CardWrapper = ({ children }: Props) => {
  return <div className="cardWrapper">{children}</div>;
};

export default CardWrapper;