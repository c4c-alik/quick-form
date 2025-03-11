<template>
  <el-drawer v-model="dialogVisible" direction="rtl">
    <template #header>
      <h4>Add Strategy</h4>
    </template>
    <template #default>
      <el-table :data="tableData" min-height="300">
        <el-table-column prop="name" label="Name" width="120" />
        <el-table-column prop="state" label="State" width="120" />
        <el-table-column prop="city" label="City" width="120" />
        <el-table-column prop="address" label="Address" width="600" />
        <el-table-column prop="zip" label="Zip" width="120" />
        <el-table-column fixed="right" label="Operations" min-width="120">
          <template #default="scope">
            <el-button link type="primary" size="small" @click.prevent="deleteRow(scope.$index)">
              Remove
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-button class="mt-4" style="width: 100%" @click="onAddItem">
        Add Item
      </el-button>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="cancel">cancel</el-button>
        <el-button type="primary" @click="submit">confirm</el-button>
      </div>
    </template>
  </el-drawer>

  <strategy-form ref="formRef"></strategy-form>
</template>
<script setup>
import { ElButton, ElDrawer, ElMessage, ElMessageBox, ElTable, ElTableColumn } from "element-plus";
import { ref } from "vue";
import StrategyForm from './StrategyForm.vue'

const formRef = ref(null)
const dialogVisible = ref(false)
const tableData = ref([
  {
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
])

const deleteRow = (index) => {
  tableData.value.splice(index, 1)
}

const onAddItem = () => {
  // tableData.value.push({
  //   name: 'Tom',
  //   state: 'California',
  //   city: 'Los Angeles',
  //   address: 'No. 189, Grove St, Los Angeles',
  //   zip: 'CA 90036',
  // })
  formRef.value.open()
}

const submit = () => {

  // 关闭表单
  dialogVisible.value = false
  ElMessage({
    message: 'Create Success',
    type: 'success',
    duration: '1500',
    offset: 80,
  })
}

const cancel = () => {
  ElMessageBox.confirm(`Are you sure you want to close this?`)
    .then(() => {
      dialogVisible.value = false
    })
    .catch(() => {
      // catch error
    })
}

const open = async () => {
  dialogVisible.value = true
}

defineExpose({ open })
</script>

<style lang="scss" scoped>
.el-table {
  overflow-y: scroll;
  max-height: 90%;
}
</style>