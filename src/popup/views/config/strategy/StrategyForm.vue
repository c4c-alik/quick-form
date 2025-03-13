<template>
  <el-dialog v-model="dialogVisible" :title="formTitle" width="500">
    <el-form :model="strategyForm" label-suffix=":" :rules="rules" ref="formRef">
      <el-form-item label="label" prop="label" :label-width="formLabelWidth">
        <el-input autocomplete="off" v-model="strategyForm.label"/>
      </el-form-item>
      <el-form-item label="type" prop="type" :label-width="formLabelWidth">
        <el-select placeholder="Please select a Type" v-model="strategyForm.type">
          <el-option label="Name" value="name"/>
          <el-option label="Email" value="email"/>
          <el-option label="Other" value="other"/>
        </el-select>
      </el-form-item>
      <el-form-item label="method" prop="method" :label-width="formLabelWidth">
        <el-select placeholder="Please select a method" v-model="strategyForm.method">
          <el-option label="Merge" value="merge"/>
          <el-option label="Random" value="random"/>
          <el-option label="Custom" value="regex"/>
        </el-select>
      </el-form-item>
      <el-form-item v-if="equals(strategyForm.method, 'regex')" label="expression" prop="expression"
                    :label-width="formLabelWidth">
        <el-input autocomplete="off" v-model="strategyForm.expression"/>
      </el-form-item>
      <el-form-item v-else-if="!isBlank(strategyForm.method)" label="element" prop="element"
                    :label-width="formLabelWidth">
        <el-input autocomplete="off" v-model="strategyForm.element"/>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">Cancel</el-button>
        <el-button type="primary" @click="save(formRef)">
          Confirm
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import {ref, reactive} from 'vue'
import {ElButton, ElInput, ElDialog, ElForm, ElFormItem, ElSelect, ElOption} from "element-plus";
import {equals, isBlank} from '@/utils/StrUtils';

const formRef = ref()
const formType = ref('create')
const formTitle = ref('Add Config')
const formIndex = ref(0)
const dialogVisible = ref(false)
const formLabelWidth = '120px'

const initData = {
  label: '',
  type: '',
  method: '',
  element: '',
  expression: ''
}
const strategyForm = ref({...initData})

const checkExpression = (rule, value, callback) => {
  if (!equals(strategyForm.value.method, 'regex')) {
    return callback()
  }

  if (isBlank(value)) {
    return callback(new Error('Please input the expression'))
  } else {
    callback()
  }
}
const rules = reactive({
  label: [
    {required: true, message: 'Please input Label name', trigger: 'blur'},
  ],
  type: [
    {
      required: true,
      message: 'Please select Type',
      trigger: 'blur',
    },
  ],
  method: [
    {
      required: true,
      message: 'Please select fill method',
      trigger: 'blur',
    },
  ],
  expression: [{validator: checkExpression, trigger: 'blur'}],
})

const emit = defineEmits(['saveConfig', 'editConfig'])

const save = (formValidate) => {
  formValidate.validate((valid) => {
    if (valid) {
      console.log('submit!')
      if (equals(formType.value, 'create')) {
        emit('saveConfig', strategyForm.value)
      } else {
        emit('editConfig', strategyForm.value, formIndex.value)
      }
      dialogVisible.value = false
    } else {
      console.log('error submit!')
    }
  })
}

const open = async (type, config, index) => {
  formType.value = type

  if (equals(formType.value, 'create')) {
    formTitle.value = 'Add Config'
    strategyForm.value = {...initData}
    formIndex.value = 0
  } else {
    formTitle.value = 'Update Config'
    strategyForm.value = {...config}
    formIndex.value = index
  }
  dialogVisible.value = true
}
defineExpose({open})
</script>

<style lang="scss" scoped>
// 修改提示框的颜色
:deep(.el-popper) {
  background-color: white !important;
  border-color: blue !important;
  color: black !important;
}

.el-popper {
  background-color: white !important;
  border-color: blue !important;
  color: black !important;
}

.el-popper__arrow::before {
  background-color: $color-1 !important;
  border-color: $color-1 !important;
}
</style>