import test from 'node:test';
import assert from 'node:assert/strict';
import {learningProgress} from '../src/learning-guidance.js';
const units=[{id:'r',type:'text'},{id:'a',type:'quiz'},{id:'v',type:'video'},{id:'l',type:'lab'},{id:'p',type:'practical'}];
test('all readings and activities required; optional work cannot replace them',()=>{assert.equal(learningProgress(units,['r','v','l','p']).finished,false);assert.equal(learningProgress(units,['r','a']).finished,true);assert.equal(learningProgress(units,['r','a','v','l','p']).total,2);});
test('unpublished mandatory work and empty courses cannot be completed',()=>{assert.equal(learningProgress([...units,{id:'draft',type:'text',status:'draft'}],['r','a','draft']).finished,false);assert.equal(learningProgress([],[]).finished,false);});
