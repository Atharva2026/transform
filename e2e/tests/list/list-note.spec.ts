import {expect, test} from '../../fixtures/test';
import {visualTestStoryModule} from '../../fixtures/utils/testStoryModule';
import * as stories from '../../stories/list/NoteInteractions.stories';

test('Note interaction stories are defined', () => {
    const {default: meta, ...storyMap} = stories;

    expect(meta.title).toBe('Builtins/List/NoteInteractions');
    expect(Object.keys(storyMap).length).toBeGreaterThan(0);
});

visualTestStoryModule(stories);
