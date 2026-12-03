<script setup lang="ts">
import { reactive, watch } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { ref } from 'vue'
import type { NodeItem, NodeRoleType } from '@/types/node'

const props = defineProps<{
  visible: boolean
  mode: 'create' | 'edit'
  initialData?: NodeItem | null
}>()

const emit = defineEmits<{
  (e: 'update:visible', val: boolean): void
  (e: 'submit', payload: Omit<NodeItem, 'id'> & { id?: string }): void
}>()

const formRef = ref<FormInstance>()

const form = reactive({
  id: '',
  name: '',
  hostname: '',
  addressType: '数据地址',
  address: '',
  roles: ['control', 'agent'] as NodeRoleType[],
  status: 'online' as NodeItem['status'],
  os: 'centos.7.6.x86_64',
  softwareVersion: '9.1.7.0-16984',
  kernelVersion: '3.10.0-957.el7.x86_64',
  businessGroup: '未分组',
  owner: 'admin',
  description: '',
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入节点名称', trigger: 'blur' }],
  hostname: [{ required: true, message: '请输入主机名', trigger: 'blur' }],
  address: [{ required: true, message: '请输入节点IP地址', trigger: 'blur' }],
  roles: [{ type: 'array', required: true, message: '请至少选择一个节点角色', trigger: 'change' }],
}

watch(
  () => [props.visible, props.mode, props.initialData],
  () => {
    if (!props.visible) return
    if (props.mode === 'edit' && props.initialData) {
      Object.assign(form, {
        id: props.initialData.id,
        name: props.initialData.name,
        hostname: props.initialData.hostname,
        addressType: props.initialData.addressType,
        address: props.initialData.address,
        roles: [...props.initialData.roles],
        status: props.initialData.status,
        os: props.initialData.os,
        softwareVersion: props.initialData.softwareVersion,
        kernelVersion: props.initialData.kernelVersion,
        businessGroup: props.initialData.businessGroup,
        owner: props.initialData.owner,
        description: props.initialData.description ?? '',
      })
    } else {
      Object.assign(form, {
        id: '',
        name: '',
        hostname: '',
        addressType: '数据地址',
        address: '',
        roles: ['control', 'agent'],
        status: 'online',
        os: 'fos23.5.10.0-136.49.0.127.u85.fos.x86_64',
        softwareVersion: '9.1.7.0-16984',
        kernelVersion: '5.10.0-136.49.0.127.u85.fos.x86_64',
        businessGroup: '未分组',
        owner: 'admin',
        description: '',
      })
    }
  },
  { immediate: true },
)

async function handleConfirm() {
  if (!formRef.value) return
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  emit('submit', {
    id: form.id || undefined,
    name: form.name.trim(),
    hostname: form.hostname.trim(),
    addressType: form.addressType,
    address: form.address.trim(),
    roles: [...form.roles],
    status: form.status,
    os: form.os.trim(),
    softwareVersion: form.softwareVersion.trim(),
    kernelVersion: form.kernelVersion.trim(),
    businessGroup: form.businessGroup,
    owner: form.owner,
    description: form.description.trim(),
    cpuCores: 16,
    memoryGb: 64,
    diskUsagePercent: 25,
    lastHeartbeat: new Date().toLocaleString('zh-CN', { hour12: false }),
  })
  emit('update:visible', false)
}
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="mode === 'create' ? '新建节点' : '修改节点'"
    width="580px"
    @update:model-value="(val: boolean) => emit('update:visible', val)"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="96px" size="small">
      <el-form-item label="节点名称" prop="name">
        <el-input v-model="form.name" placeholder="例如：172.20.71.134 或 oracle6686" />
      </el-form-item>

      <el-form-item label="主机名" prop="hostname">
        <el-input v-model="form.hostname" placeholder="例如：i2box134" />
      </el-form-item>

      <el-form-item label="节点地址" prop="address">
        <el-input v-model="form.address" placeholder="例如：172.20.71.134">
          <template #prepend>
            <el-select v-model="form.addressType" style="width: 105px">
              <el-option label="数据地址" value="数据地址" />
              <el-option label="管理地址" value="管理地址" />
            </el-select>
          </template>
        </el-input>
      </el-form-item>

      <el-form-item label="节点角色" prop="roles">
        <el-checkbox-group v-model="form.roles">
          <el-checkbox value="control">控制节点</el-checkbox>
          <el-checkbox value="backup">备端节点</el-checkbox>
          <el-checkbox value="storage">存储节点</el-checkbox>
          <el-checkbox value="agent">生产代理</el-checkbox>
        </el-checkbox-group>
      </el-form-item>

      <el-row :gutter="12">
        <el-col :span="12">
          <el-form-item label="业务组">
            <el-select v-model="form.businessGroup" style="width: 100%">
              <el-option label="未分组" value="未分组" />
              <el-option label="核心交易库" value="核心交易库" />
              <el-option label="容灾存储池" value="容灾存储池" />
              <el-option label="办公协同" value="办公协同" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="节点状态">
            <el-select v-model="form.status" style="width: 100%">
              <el-option label="在线" value="online" />
              <el-option label="告警" value="warning" />
              <el-option label="离线" value="offline" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <el-form-item label="操作系统">
        <el-input v-model="form.os" />
      </el-form-item>

      <el-row :gutter="12">
        <el-col :span="12">
          <el-form-item label="软件版本">
            <el-input v-model="form.softwareVersion" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="所有者">
            <el-input v-model="form.owner" />
          </el-form-item>
        </el-col>
      </el-row>

      <el-form-item label="备注说明">
        <el-input v-model="form.description" type="textarea" :rows="2" placeholder="可选填写节点用途或机房位置" />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button size="small" @click="emit('update:visible', false)">取消</el-button>
      <el-button type="primary" size="small" @click="handleConfirm">确定</el-button>
    </template>
  </el-dialog>
</template>
