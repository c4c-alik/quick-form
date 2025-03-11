<template>
  <div class="strategy">
    <div class="small-show">
      <el-card shadow="never" class="table-search">
        <el-button @click="openForm('create')" :icon="CirclePlus">
          <span>
            Click Me To Create New One!
          </span>
        </el-button>
      </el-card>

      <el-card shadow="never">
        <el-table :data="tableData" header-align="center" align="center" stripe>
          <el-table-column min-width="180" prop="name" label="Name" header-align="center" align="center" />
          <el-table-column width="80" prop="enable" label="Enable" header-align="center" align="center">
            <template #default="scope">
              <el-switch v-model="scope.row.enable" active-color="#13ce66" size="small" />
            </template>
          </el-table-column>
          <el-table-column width="120" label="Operations" header-align="center" align="center">
            <template #default="scope">
              <el-tooltip content="Edit" placement="top-end">
                <el-button size="small" circle :icon="Edit" @click="handleEdit(scope.$index, scope.row)" />
              </el-tooltip>
              <el-tooltip effect="dark" content="Delete" placement="top-end">
                <el-button size="small" circle type="danger" :icon="Delete"
                  @click="handleDelete(scope.$index, scope.row)" />
              </el-tooltip>

            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </div>

    <div class="large-show">
      <el-card shadow="never" class="table-search">
        <el-input v-model="input2" style="width: 240px" placeholder="Please Input" :suffix-icon="Search" />
        <el-button color="#c2edce" @click="openForm('create')" :icon="CirclePlus">
          <span>
            Create
          </span>
        </el-button>
      </el-card>

      <el-card shadow="never">
        <el-table :data="tableData" stripe>
          <el-table-column min-width="200" prop="name" label="Name" header-align="center" align="center" />
          <el-table-column width="80" prop="enable" label="Enable" header-align="center" align="center">
            <template #default="scope">
              <el-switch v-model="scope.row.enable" active-color="#13ce66" size="small" />
            </template>
          </el-table-column>
          <el-table-column min-width="180" max-width="280" prop="createTime" header-align="center" align="center"
            label="CreateTime" />
          <el-table-column width="220" label="Operations" header-align="center" align="center">
            <template #default="scope">
              <el-button :icon="Edit" size="small" round @click="handleEdit(scope.$index, scope.row)">
                Edit
              </el-button>
              <el-button :icon="Delete" size="small" round type="danger" @click="handleDelete(scope.$index, scope.row)">
                Delete
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </div>
  </div>

  <strategy-drawer ref="drawerRef"></strategy-drawer>
</template>

<script setup>
import { equalsIgnoreCase } from '@/utils/StrUtils'
import StrategyDrawer from "./StrategyDrawer.vue";
import {
  Edit,
  Delete,
  Search,
  CirclePlus
} from '@element-plus/icons-vue'
import { ElCard, ElTable, ElTableColumn, ElSwitch, ElButton, ElTooltip, ElInput } from 'element-plus'
import { ref } from 'vue'

const drawerRef = ref(null)
const tableData = ref([])
tableData.value = [
  {
    id: '1',
    name: 'General',
    enable: true,
    createTime: '2019-11-01 10:00:00',
  },
  {
    id: '2',
    name: 'PersonInfo',
    enable: true,
    createTime: '2019-11-01 10:00:00',
  },
  {
    id: '3',
    name: 'Security',
    enable: true,
    createTime: '2019-11-01 10:00:00',
  },
]

/**
 * @description: 打开表单
 * @param {type} 操作类型
 * @author: liuyuan
 * @date: 2025-03-10 21:27:04
 */
const openForm = (type) => {
  console.log(type)
  if (equalsIgnoreCase(type, 'create')) {
    drawerRef.value.open()
  }
}

const handleEdit = (index, row) => {
  console.log(index, row)
}
const handleDelete = (index, row) => {
  console.log(index, row)
}

</script>

<style lang="scss" scoped>
.strategy {
  width: 100%;
  height: 100%;
  padding: 5px;
  box-sizing: border-box;
  background-color: $color-5;

  .el-card {
    width: 100% !important;

    &.table-search {
      margin-bottom: 5px;

      .el-button {
        color: $color-1;
        background-color: $color-4;
        border-color: $color-4;

        &:hover {
          background-color: $color-4-hover;
          // border-color: $color-4-hover;
          transition: background-color 0.2s ease-in;
          // transition: border-color 0.2s ease-in;
        }

      }

      :deep(.el-card__body) {
        display: flex;
        justify-content: center;
        align-items: center;
      }
    }

    .el-table {
      width: 100% !important;
    }
  }

  .large-show {
    .table-search:deep(.el-card__body) {
      display: flex;
      justify-content: end;
      gap: 20px;
      align-items: center;
    }
  }


  .large-show {
    height: 100%;
    display: block !important;
  }

  .small-show {
    height: 100%;
    display: none !important;
  }

  @media (max-width: 560px) {
    .large-show {
      display: none !important;
    }

    .small-show {
      display: block !important;
    }
  }
}
</style>