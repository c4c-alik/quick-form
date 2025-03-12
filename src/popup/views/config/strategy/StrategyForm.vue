<template>
  <el-dialog v-model="dialogVisible" title="Add Config" width="500">
    <el-form :model="strategyForm">
      <el-form-item label="label" prop="label" :label-width="formLabelWidth">
        <el-input autocomplete="off"/>
      </el-form-item>
      <el-form-item label="type" prop="type" :label-width="formLabelWidth">
        <el-select placeholder="Please select a Type">
          <el-option label="Name" value="name"/>
          <el-option label="Email" value="email"/>
          <el-option label="Other" value="other"/>
        </el-select>
      </el-form-item>
      <el-form-item label="method" prop="method" :label-width="formLabelWidth">
        <el-select placeholder="Please select a method">
          <el-option label="Merge" value="merge"/>
          <el-option label="Random" value="random"/>
          <el-option label="Custom" value="regex"/>
        </el-select>
      </el-form-item>
      <el-form-item label="element" prop="element" :label-width="formLabelWidth">
        <el-input autocomplete="off"/>
      </el-form-item>
      <el-form-item label="expression" prop="expression" :label-width="formLabelWidth">
        <el-input autocomplete="off"/>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">Cancel</el-button>
        <el-button type="primary" @click="dialogVisible = false">
          Confirm
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import {reactive, ref} from 'vue'
import {ElButton, ElInput, ElDialog, ElForm, ElFormItem, ElSelect, ElOption} from "element-plus";

const dialogVisible = ref(false)
const formLabelWidth = '140px'

const strategyForm = reactive({
  label: 'aaa',
  type: '',
  method: '',
  element: '',
  expression: ''
})

const open = async () => {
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

.el-popper__arrow::before {
  background-color: $color-1 !important;
  border-color: $color-1 !important;
}
</style>