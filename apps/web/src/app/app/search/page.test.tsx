// @vitest-environment jsdom

import { render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import SearchPage from './page';
import { getMessageCount } from '@/lib/search/db';

vi.mock('@/lib/search/db', () => ({
  getMessageCount: vi.fn(),
}));

vi.mock('@/components/search/MessageSearch', () => ({
  MessageSearch: () => null,
}));

vi.mock('next/link', () => ({
  default: ({ children }: { children: React.ReactNode }) => <a>{children}</a>,
}));

describe('SearchPage', () => {
  beforeEach(() => {
    vi.mocked(getMessageCount).mockResolvedValue(23);
  });

  it('shows the indexed message count after the initial load', async () => {
    render(<SearchPage />);

    await waitFor(() => {
      expect(screen.getByText(/23 messages indexed on this device/)).toBeTruthy();
    });
    expect(getMessageCount).toHaveBeenCalledOnce();
  });
});