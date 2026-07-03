import type { ReactElement } from "react";

export interface EmptyStateProps {
  readonly title: string;
}

export const EmptyState = ({ title }: EmptyStateProps): ReactElement => {
  // TODO: Replace with shared design-system component.
  return <div>{title}</div>;
};
