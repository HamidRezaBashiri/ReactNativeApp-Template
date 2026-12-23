import { useTemplateFilterStore } from './useTemplateFilterStore';

describe('useTemplateFilterStore', () => {
  beforeEach(() => {
    useTemplateFilterStore.getState().reset();
  });

  it('defaults to all filter with no local notes', () => {
    const state = useTemplateFilterStore.getState();
    expect(state.filter).toBe('all');
    expect(state.localNotes).toEqual([]);
  });

  it('updates filter and prepends notes', () => {
    useTemplateFilterStore.getState().setFilter('active');
    useTemplateFilterStore.getState().addLocalNote('First');
    useTemplateFilterStore.getState().addLocalNote('Second');

    const state = useTemplateFilterStore.getState();
    expect(state.filter).toBe('active');
    expect(state.localNotes).toEqual(['Second', 'First']);
  });
});
