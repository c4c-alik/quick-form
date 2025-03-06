<template>
  <div class="strategy">
    <el-card shadow="never">
      <el-table :data="tableData" stripe>
        <el-table-column min-width="100" width="180" max-width="400" prop="date" label="Date"/>
        <el-table-column min-width="100" width="180" max-width="400" prop="name" label="Name"/>
        <el-table-column min-width="100" width="180" max-width="400" prop="address" label="Address"/>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
const tableData = [
  {
    id: '1',
    date: '2016-05-03',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    id: '2',
    date: '2016-05-02',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    id: '3',
    date: '2016-05-04',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    id: '4',
    date: '2016-05-01',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
]
</script>

<style lang="scss" scoped>
.strategy {
  width: 100%;
  height: 100%;
  padding: 5px;
  box-sizing: border-box;
  background-color: $color-5;

  .el-card{
    width: 100% !important;
    height: 100% !important;

    .el-table {
      width: 100% !important;
    }
  }
}
</style>