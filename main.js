import { Button, Select } from 'antdv-next'
import { createApp, h, ref } from 'vue'

const options = [
  { value: 'read', label: '只读权限' },
  { value: 'write', label: '编辑权限' },
]

createApp({
  setup() {
    const revision = ref(0)
    const singleValue = ref('read')
    const multipleValue = ref(['read'])
    const lastSingle = ref('尚未操作')
    const lastMultiple = ref('尚未操作')
    const lastUncontrolled = ref('尚未操作')
    const card = (id, title, description, selectProps, state) => h('section', { id }, [
      h('h2', title),
      h('p', { class: 'description' }, description),
      h(Select, { options, virtual: false, style: { width: '100%' }, ...selectProps, key: `${id}-${revision.value}` }),
      h('div', { class: 'state' }, state),
    ])
    return () => h('main', [
      h('header', [
        h('div', [h('span', { class: 'eyebrow' }, '访问权限设置'), h('h1', 'Select 受控值同步')]),
        h(Button, { onClick: () => { revision.value++; lastSingle.value = lastMultiple.value = lastUncontrolled.value = '尚未操作' } }, () => '重置示例'),
      ]),
      h('p', { class: 'intro' }, '前两组由父组件固定传入只读权限。选择编辑权限或点击清空时，组件可以发出事件，显示值应继续与父组件保持一致。'),
      h('div', { class: 'cards' }, [
        card('single', '受控单选', '选择“编辑权限”，或点击右侧清空按钮。', {
          value: singleValue.value, allowClear: true, placeholder: '请选择权限',
          onChange: value => { lastSingle.value = JSON.stringify(value) ?? 'undefined' },
        }, [h('div', ['父组件 value：', h('code', { class: 'parent-value' }, JSON.stringify(singleValue.value))]), h('div', ['最近 change：', h('code', { class: 'last-change' }, lastSingle.value)])]),
        card('multiple', '受控多选', '勾选“编辑权限”，父组件仍保持 ["read"]。', {
          mode: 'multiple', value: multipleValue.value,
          onChange: value => { lastMultiple.value = JSON.stringify(value) },
        }, [h('div', ['父组件 value：', h('code', { class: 'parent-value' }, JSON.stringify(multipleValue.value))]), h('div', ['最近 change：', h('code', { class: 'last-change' }, lastMultiple.value)])]),
        card('uncontrolled', '非受控对照', '仅设置 defaultValue，选择后应正常更新显示。', {
          defaultValue: 'read',
          onChange: value => { lastUncontrolled.value = JSON.stringify(value) },
        }, [h('div', ['defaultValue：', h('code', '"read"')]), h('div', ['最近 change：', h('code', { class: 'last-change' }, lastUncontrolled.value)])]),
      ]),
      h('p', { class: 'note' }, 'read = 只读权限 · write = 编辑权限。受控示例仅记录 change 事件，不把新值写回 value。'),
    ])
  },
}).mount('#app')
